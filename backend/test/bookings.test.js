import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'

describe('reserva de citas', () => {
  it('rechaza una reserva con datos incompletos', async () => {
    const res = await request(app).post('/api/bookings').send({ service: { name: 'Consulta', price: 100 } })
    expect(res.status).toBe(400)
  })

  it('crea una reserva en modo demo cuando no hay MP_ACCESS_TOKEN', async () => {
    const res = await request(app)
      .post('/api/bookings')
      .send({
        service: { id: 'svc-1', name: 'Consulta', price: 100000 },
        modality: 'virtual',
        date: '2026-12-01',
        time: '10:00',
        client: { name: 'Cliente Demo', email: `demo-${Date.now()}@test.com`, phone: '3001234567' },
      })
    expect(res.status).toBe(200)
    expect(res.body.demo).toBe(true)
    expect(res.body.bookingId).toBeTypeOf('string')
  })
})
