import { describe, it, expect, afterEach } from 'vitest'
import crypto from 'crypto'
import request from 'supertest'
import { app } from '../src/app.js'

describe('webhook de Mercado Pago', () => {
  afterEach(() => {
    delete process.env.MP_WEBHOOK_SECRET
  })

  it('sin MP_WEBHOOK_SECRET configurado, acepta la notificación (modo demo/dev)', async () => {
    const res = await request(app).post('/api/mercadopago/webhook').send({})
    expect(res.status).toBe(200)
  })

  it('con MP_WEBHOOK_SECRET configurado, rechaza una notificación sin firma', async () => {
    process.env.MP_WEBHOOK_SECRET = 'un-secreto'
    const res = await request(app)
      .post('/api/mercadopago/webhook')
      .query({ 'data.id': '12345' })
      .send({})
    expect(res.status).toBe(401)
  })

  it('con MP_WEBHOOK_SECRET configurado, rechaza una firma inválida', async () => {
    process.env.MP_WEBHOOK_SECRET = 'un-secreto'
    const res = await request(app)
      .post('/api/mercadopago/webhook')
      .query({ 'data.id': '12345' })
      .set('x-request-id', 'req-1')
      .set('x-signature', 'ts=1000,v1=firmainvalida')
      .send({})
    expect(res.status).toBe(401)
  })

  it('con MP_WEBHOOK_SECRET configurado, acepta una firma válida', async () => {
    process.env.MP_WEBHOOK_SECRET = 'un-secreto'
    const ts = '1000'
    const requestId = 'req-1'
    const dataId = '12345'
    const manifest = `id:${dataId};request-id:${requestId};ts:${ts};`
    const v1 = crypto.createHmac('sha256', 'un-secreto').update(manifest).digest('hex')

    const res = await request(app)
      .post('/api/mercadopago/webhook')
      .query({ 'data.id': dataId })
      .set('x-request-id', requestId)
      .set('x-signature', `ts=${ts},v1=${v1}`)
      .send({})
    expect(res.status).toBe(200)
  })
})
