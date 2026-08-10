import { MercadoPagoConfig, Preference } from 'mercadopago'

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN || 'TEST-ACCESS-TOKEN-PLACEHOLDER',
})

const preferenceClient = new Preference(client)

/**
 * Crea una preferencia de pago para una cita.
 * Devuelve el init_point al que se redirige al cliente para pagar.
 */
export async function createPreference({ bookingId, service, modality }) {
  const baseUrl = process.env.PUBLIC_APP_URL || 'http://localhost:5173'
  const backUrl = `${baseUrl}/confirmacion`

  const preference = await preferenceClient.create({
    body: {
      items: [
        {
          id: service.id,
          title: `${service.name} (${modality === 'virtual' ? 'Videollamada' : 'Presencial'})`,
          quantity: 1,
          unit_price: service.price,
          currency_id: 'COP',
        },
      ],
      external_reference: bookingId,
      back_urls: {
        success: `${backUrl}?status=approved&booking=${bookingId}`,
        pending: `${backUrl}?status=pending&booking=${bookingId}`,
        failure: `${backUrl}?status=failure&booking=${bookingId}`,
      },
      auto_return: 'approved',
      notification_url: `${process.env.PUBLIC_API_URL || 'http://localhost:4000'}/api/mercadopago/webhook`,
    },
  })

  return preference
}
