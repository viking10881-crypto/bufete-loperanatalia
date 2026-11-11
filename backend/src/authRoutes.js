import { Router } from 'express'
import { nanoid } from 'nanoid'
import { db } from './db.js'
import { signToken, hashPassword, comparePassword } from './auth.js'

export const authRouter = Router()

// La administradora es una sola cuenta configurada por variables de entorno
// (ver backend/.env.example y `npm run hash-password` para generar el hash).
authRouter.post('/admin/login', async (req, res) => {
  const { email, password } = req.body || {}
  const adminEmail = process.env.ADMIN_EMAIL
  const adminHash = process.env.ADMIN_PASSWORD_HASH

  if (!adminEmail || !adminHash) {
    return res.status(500).json({ error: 'La cuenta de administradora no está configurada' })
  }
  if (!email || !password) {
    return res.status(400).json({ error: 'Correo y contraseña requeridos' })
  }

  const ok = email.toLowerCase() === adminEmail.toLowerCase() && await comparePassword(password, adminHash)
  if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' })

  const token = signToken({ role: 'admin', email: adminEmail })
  res.json({ token })
})

authRouter.post('/client/login', async (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) {
    return res.status(400).json({ error: 'Correo y contraseña requeridos' })
  }

  await db.read()
  const client = db.data.clients.find((c) => c.email.toLowerCase() === email.toLowerCase())
  if (!client?.passwordHash) return res.status(401).json({ error: 'Credenciales inválidas' })

  const ok = await comparePassword(password, client.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' })

  const token = signToken({ role: 'client', email: client.email })
  res.json({ token, email: client.email, name: client.name })
})

function normalizePhone(phone) {
  return (phone || '').replace(/\D/g, '')
}

// Registro: habilita el acceso al portal para un correo que ya tiene una cita
// agendada, o crea el perfil de cliente si es la primera vez que se registra.
//
// El correo por sí solo NO es un secreto (se entrega al agendar una cita), así
// que no basta como prueba de identidad para "reclamar" un perfil de cliente
// que ya tiene historial de citas, documentos y pagos reales: por eso exigimos
// que el teléfono coincida con el que la abogada tiene registrado para ese
// cliente. Esto no sustituye una verificación real por correo/SMS, pero evita
// que cualquiera que solo conozca el correo de un cliente tome su cuenta.
authRouter.post('/client/register', async (req, res) => {
  const { email, password, name, phone } = req.body || {}
  if (!email || !password || password.length < 8) {
    return res.status(400).json({ error: 'Correo y contraseña (mínimo 8 caracteres) requeridos' })
  }

  await db.read()
  const existing = db.data.clients.find((c) => c.email.toLowerCase() === email.toLowerCase())
  if (existing?.passwordHash) {
    return res.status(409).json({ error: 'Ya existe una cuenta con este correo. Inicia sesión.' })
  }
  if (existing?.phone) {
    if (!phone || normalizePhone(phone) !== normalizePhone(existing.phone)) {
      return res.status(403).json({
        error: 'Ese correo ya tiene historial con el despacho. Ingresa el teléfono registrado para activar tu acceso, o contacta a la abogada.',
      })
    }
  }

  const passwordHash = await hashPassword(password)

  await db.update(({ clients }) => {
    const client = clients.find((c) => c.email.toLowerCase() === email.toLowerCase())
    if (client) {
      client.passwordHash = passwordHash
      client.name = client.name || name
    } else {
      clients.push({
        id: nanoid(),
        name: name || email,
        email,
        phone: '',
        totalPaid: 0,
        appointments: 0,
        passwordHash,
      })
    }
  })

  const token = signToken({ role: 'client', email })
  res.json({ token, email, name: name || existing?.name })
})
