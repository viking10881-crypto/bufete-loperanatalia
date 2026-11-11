import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'

describe('autenticación de administradora', () => {
  it('rechaza credenciales inválidas', async () => {
    const res = await request(app)
      .post('/api/auth/admin/login')
      .send({ email: 'admin@test.com', password: 'incorrecta' })
    expect(res.status).toBe(401)
  })

  it('acepta las credenciales configuradas y devuelve un token', async () => {
    const res = await request(app)
      .post('/api/auth/admin/login')
      .send({ email: 'admin@test.com', password: 'adminpass123' })
    expect(res.status).toBe(200)
    expect(res.body.token).toBeTypeOf('string')
  })
})

describe('autenticación de clientes', () => {
  it('registra una cuenta nueva y permite iniciar sesión después', async () => {
    const email = `cliente-${Date.now()}@test.com`

    const register = await request(app)
      .post('/api/auth/client/register')
      .send({ email, password: 'clavesegura123', name: 'Cliente Test' })
    expect(register.status).toBe(200)
    expect(register.body.token).toBeTypeOf('string')

    const login = await request(app)
      .post('/api/auth/client/login')
      .send({ email, password: 'clavesegura123' })
    expect(login.status).toBe(200)
    expect(login.body.token).toBeTypeOf('string')
  })

  it('rechaza un segundo registro sobre el mismo correo', async () => {
    const email = `cliente-dup-${Date.now()}@test.com`
    await request(app).post('/api/auth/client/register').send({ email, password: 'clavesegura123' })

    const second = await request(app)
      .post('/api/auth/client/register')
      .send({ email, password: 'otraClave123' })
    expect(second.status).toBe(409)
  })

  it('rechaza contraseñas demasiado cortas', async () => {
    const res = await request(app)
      .post('/api/auth/client/register')
      .send({ email: `corta-${Date.now()}@test.com`, password: '123' })
    expect(res.status).toBe(400)
  })

  it('impide reclamar con solo el correo la cuenta de un cliente que ya tiene una cita agendada', async () => {
    const email = `con-historial-${Date.now()}@test.com`
    await request(app).post('/api/bookings').send({
      service: { id: 'svc-1', name: 'Consulta', price: 50000 },
      modality: 'presencial',
      date: '2026-12-01',
      time: '09:00',
      client: { name: 'Cliente Real', email, phone: '3001112233' },
    })

    const sinTelefono = await request(app)
      .post('/api/auth/client/register')
      .send({ email, password: 'clavesegura123' })
    expect(sinTelefono.status).toBe(403)

    const telefonoIncorrecto = await request(app)
      .post('/api/auth/client/register')
      .send({ email, password: 'clavesegura123', phone: '3009999999' })
    expect(telefonoIncorrecto.status).toBe(403)

    const telefonoCorrecto = await request(app)
      .post('/api/auth/client/register')
      .send({ email, password: 'clavesegura123', phone: '300 111 2233' })
    expect(telefonoCorrecto.status).toBe(200)
  })
})

describe('protección de rutas administrativas', () => {
  it('rechaza el acceso sin token', async () => {
    const res = await request(app).get('/api/clients')
    expect(res.status).toBe(401)
  })

  it('rechaza el token de un cliente en una ruta de administradora', async () => {
    const email = `cliente-${Date.now()}@test.com`
    const { body } = await request(app)
      .post('/api/auth/client/register')
      .send({ email, password: 'clavesegura123' })

    const res = await request(app)
      .get('/api/clients')
      .set('Authorization', `Bearer ${body.token}`)
    expect(res.status).toBe(403)
  })

  it('permite el acceso con token de administradora y nunca expone passwordHash', async () => {
    const login = await request(app)
      .post('/api/auth/admin/login')
      .send({ email: 'admin@test.com', password: 'adminpass123' })

    await request(app)
      .post('/api/auth/client/register')
      .send({ email: `expuesto-${Date.now()}@test.com`, password: 'clavesegura123' })

    const res = await request(app)
      .get('/api/clients')
      .set('Authorization', `Bearer ${login.body.token}`)
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    for (const client of res.body) {
      expect(client.passwordHash).toBeUndefined()
    }
  })
})
