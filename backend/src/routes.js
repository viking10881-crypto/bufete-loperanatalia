import { Router } from 'express'
import { nanoid } from 'nanoid'
import multer from 'multer'
import crypto from 'crypto'
import path from 'path'
import { db } from './db.js'
import { createPreference } from './mercadopago.js'
import { createMeetLink } from './meet.js'
import { requireAdmin, requireAdminOrSelf } from './auth.js'
import { uploadsDir } from './uploadsDir.js'

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'])

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    // Nunca usar el nombre original en la ruta de destino: evita path traversal
    // (ej. "../../etc/passwd") y caracteres inválidos. Solo se conserva la extensión.
    const ext = path.extname(file.originalname).toLowerCase()
    cb(null, `${nanoid()}${ALLOWED_EXTENSIONS.has(ext) ? ext : ''}`)
  },
})
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    if (!ALLOWED_EXTENSIONS.has(ext)) return cb(new Error('Tipo de archivo no permitido'))
    cb(null, true)
  },
})

export const router = Router()

// Crea una reserva pendiente de pago y devuelve el link de Mercado Pago
router.post('/bookings', async (req, res) => {
  try {
    const { service, modality, date, time, client } = req.body
    if (!service || !date || !time || !client?.email) {
      return res.status(400).json({ error: 'Datos incompletos' })
    }

    const bookingId = nanoid()

    await db.update(({ appointments, clients }) => {
      appointments.push({
        id: bookingId,
        client: client.name,
        email: client.email,
        phone: client.phone,
        service: service.name,
        servicePrice: service.price,
        date,
        time,
        modality,
        status: 'pendiente',
        meetLink: null,
      })

      const existingClient = clients.find((c) => c.email === client.email)
      if (!existingClient) {
        clients.push({
          id: nanoid(),
          name: client.name,
          email: client.email,
          phone: client.phone,
          totalPaid: 0,
          appointments: 1,
        })
      } else {
        existingClient.appointments += 1
        existingClient.name = client.name || existingClient.name
        existingClient.phone = client.phone || existingClient.phone
      }
    })

    // Mientras Mercado Pago no esté configurado, completa el recorrido en modo demo.
    // Al definir MP_ACCESS_TOKEN, este mismo endpoint usa automáticamente el pago real.
    if (!process.env.MP_ACCESS_TOKEN) {
      await db.update(({ appointments, clients, payments }) => {
        const appt = appointments.find((a) => a.id === bookingId)
        appt.status = 'pagado'
        if (appt.modality === 'virtual') appt.meetLink = `https://meet.google.com/demo-${bookingId.slice(0, 7)}`

        const savedClient = clients.find((c) => c.email === appt.email)
        if (savedClient) savedClient.totalPaid += appt.servicePrice
        payments.push({
          id: `DEMO-${bookingId.slice(0, 6)}`,
          client: appt.client,
          service: appt.service,
          amount: appt.servicePrice,
          date: new Date().toISOString().slice(0, 10),
          method: 'Pago simulado · Demo',
          status: 'aprobado',
        })
      })
      return res.json({ bookingId, demo: true })
    }

    const preference = await createPreference({ bookingId, service, modality })

    res.json({ bookingId, initPoint: preference.init_point, demo: false })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'No se pudo crear la reserva' })
  }
})

// Verifica la firma del webhook de Mercado Pago (HMAC-SHA256) cuando MP_WEBHOOK_SECRET
// está configurado. Sin esto, cualquiera podría falsificar una notificación de pago.
// https://www.mercadopago.com.co/developers/es/docs/your-integrations/notifications/webhooks
function isValidMercadoPagoSignature(req) {
  const secret = process.env.MP_WEBHOOK_SECRET
  if (!secret) return true // Sin secreto configurado (demo/dev): no se puede verificar.

  const signatureHeader = req.headers['x-signature']
  const requestId = req.headers['x-request-id']
  const dataId = req.query['data.id']
  if (!signatureHeader || !requestId || !dataId) return false

  const parts = Object.fromEntries(
    signatureHeader.split(',').map((p) => p.trim().split('=').map((s) => s.trim()))
  )
  const { ts, v1 } = parts
  if (!ts || !v1) return false

  const manifest = `id:${dataId};request-id:${requestId};ts:${ts};`
  const expected = crypto.createHmac('sha256', secret).update(manifest).digest('hex')

  try {
    return crypto.timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(v1, 'hex'))
  } catch {
    return false
  }
}

// Webhook de Mercado Pago: confirma el pago y genera el link de Meet si aplica
router.post('/mercadopago/webhook', async (req, res) => {
  try {
    if (!isValidMercadoPagoSignature(req)) {
      console.warn('Webhook de Mercado Pago rechazado: firma inválida')
      return res.sendStatus(401)
    }

    const bookingId = req.query.booking || req.body?.data?.external_reference
    if (!bookingId) return res.sendStatus(200)

    await db.update(async ({ appointments, clients, payments }) => {
      const appt = appointments.find((a) => a.id === bookingId)
      if (!appt) return

      appt.status = 'pagado'
      if (appt.modality === 'virtual') {
        appt.meetLink = await createMeetLink({
          bookingId,
          date: appt.date,
          time: appt.time,
          clientName: appt.client,
        }).catch(() => null)
      }

      const client = clients.find((c) => c.email === appt.email)
      if (client) client.totalPaid += appt.servicePrice

      payments.push({
        id: `PAG-${bookingId.slice(0, 6)}`,
        client: appt.client,
        service: appt.service,
        amount: appt.servicePrice,
        date: new Date().toISOString().slice(0, 10),
        method: 'Mercado Pago',
        status: 'aprobado',
      })
    })

    res.sendStatus(200)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

// Notificaciones de eventos urgentes: citas próximas (24h) y pagos pendientes
router.get('/notifications', requireAdmin, async (req, res) => {
  await db.read()
  const { appointments } = db.data

  const now = new Date()
  const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000)

  const notifications = []

  appointments.forEach((a) => {
    const apptDate = new Date(`${a.date}T${a.time}:00`)
    const isFuture = apptDate >= now
    const isSoon = apptDate <= in24h

    if (a.status === 'pendiente') {
      notifications.push({
        id: `pago-${a.id}`,
        type: 'pago_pendiente',
        urgency: isFuture && isSoon ? 'alta' : 'media',
        message: `${a.client} aún no ha pagado su cita del ${a.date} a las ${a.time}`,
        date: apptDate.toISOString(),
      })
    } else if (isFuture && isSoon) {
      notifications.push({
        id: `cita-${a.id}`,
        type: 'cita_proxima',
        urgency: 'alta',
        message: `Cita con ${a.client} hoy/mañana a las ${a.time} (${a.modality})`,
        date: apptDate.toISOString(),
      })
    }
  })

  notifications.sort((a, b) => {
    const order = { alta: 0, media: 1, baja: 2 }
    if (order[a.urgency] !== order[b.urgency]) return order[a.urgency] - order[b.urgency]
    return new Date(a.date) - new Date(b.date)
  })

  res.json(notifications)
})

// Estadísticas para el panel de la abogada
router.get('/stats', requireAdmin, async (req, res) => {
  await db.read()
  const { appointments, clients, payments } = db.data

  const today = new Date().toISOString().slice(0, 10)
  const approvedPayments = payments.filter((p) => p.status === 'aprobado')

  const revenueByMonth = {}
  approvedPayments.forEach((p) => {
    const month = p.date.slice(0, 7) // YYYY-MM
    revenueByMonth[month] = (revenueByMonth[month] || 0) + p.amount
  })

  const revenueByService = {}
  approvedPayments.forEach((p) => {
    revenueByService[p.service] = (revenueByService[p.service] || 0) + p.amount
  })

  res.json({
    appointmentsToday: appointments.filter((a) => a.date === today).length,
    appointmentsTotal: appointments.length,
    appointmentsPending: appointments.filter((a) => a.status === 'pendiente').length,
    clientsTotal: clients.length,
    clientsPaid: clients.filter((c) => c.totalPaid > 0).length,
    revenueTotal: approvedPayments.reduce((sum, p) => sum + p.amount, 0),
    virtualAppointments: appointments.filter((a) => a.modality === 'virtual').length,
    presencialAppointments: appointments.filter((a) => a.modality === 'presencial').length,
    revenueByMonth,
    revenueByService,
  })
})

// Lecturas para el panel admin
router.get('/appointments', requireAdmin, async (req, res) => {
  await db.read()
  res.json(db.data.appointments)
})

router.get('/clients', requireAdmin, async (req, res) => {
  await db.read()
  // Nunca exponer el hash de contraseña de los clientes al panel admin.
  res.json(db.data.clients.map(({ passwordHash, ...client }) => client))
})

router.get('/payments', requireAdmin, async (req, res) => {
  await db.read()
  res.json(db.data.payments)
})

// Documentos del caso: subida, listado por cliente (portal) y listado completo (admin)
router.post('/documents', upload.single('file'), requireAdminOrSelf((req) => req.body.clientEmail), async (req, res) => {
  try {
    const { clientEmail, uploadedBy } = req.body
    if (!req.file || !clientEmail) return res.status(400).json({ error: 'Datos incompletos' })

    const doc = {
      id: nanoid(),
      clientEmail,
      uploadedBy: uploadedBy || clientEmail, // 'abogada' o el correo del cliente
      fileName: req.file.originalname,
      storedName: req.file.filename,
      size: req.file.size,
      date: new Date().toISOString().slice(0, 10),
    }

    await db.update(({ documents }) => documents.push(doc))
    res.json(doc)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'No se pudo subir el documento' })
  }
})

// Listado: la administradora ve todo; un cliente solo sus propios documentos.
router.get('/documents', requireAdminOrSelf((req) => req.query.email), async (req, res) => {
  await db.read()
  const { email } = req.query
  const docs = email
    ? db.data.documents.filter((d) => d.clientEmail === email)
    : db.data.documents
  res.json(docs)
})

async function lookupDoc(req, res, next) {
  await db.read()
  const doc = db.data.documents.find((d) => d.id === req.params.id)
  if (!doc) return res.sendStatus(404)
  req.doc = doc
  next()
}

router.get(
  '/documents/:id/download',
  lookupDoc,
  requireAdminOrSelf((req) => req.doc.clientEmail),
  (req, res) => res.download(path.join(uploadsDir, req.doc.storedName), req.doc.fileName)
)

export const __testing = { isValidMercadoPagoSignature }
