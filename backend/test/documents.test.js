import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'

async function registerClient(email) {
  const res = await request(app)
    .post('/api/auth/client/register')
    .send({ email, password: 'clavesegura123' })
  return res.body.token
}

async function adminToken() {
  const res = await request(app)
    .post('/api/auth/admin/login')
    .send({ email: 'admin@test.com', password: 'adminpass123' })
  return res.body.token
}

describe('subida y descarga de documentos', () => {
  it('sanitiza nombres de archivo maliciosos (path traversal)', async () => {
    const email = `doc-${Date.now()}@test.com`
    const token = await registerClient(email)

    const res = await request(app)
      .post('/api/documents')
      .set('Authorization', `Bearer ${token}`)
      .field('clientEmail', email)
      .attach('file', Buffer.from('contenido'), '../../../etc/evil.pdf')

    expect(res.status).toBe(200)
    expect(res.body.storedName).not.toContain('..')
    expect(res.body.storedName).not.toContain('/')
    expect(res.body.storedName.endsWith('.pdf')).toBe(true)
  })

  it('rechaza extensiones no permitidas', async () => {
    const email = `doc-${Date.now()}@test.com`
    const token = await registerClient(email)

    const res = await request(app)
      .post('/api/documents')
      .set('Authorization', `Bearer ${token}`)
      .field('clientEmail', email)
      .attach('file', Buffer.from('contenido'), 'script.exe')

    expect(res.status).toBe(500)
  })

  it('impide que un cliente suba documentos a nombre de otro cliente', async () => {
    const own = `propio-${Date.now()}@test.com`
    const other = `otro-${Date.now()}@test.com`
    const token = await registerClient(own)

    const res = await request(app)
      .post('/api/documents')
      .set('Authorization', `Bearer ${token}`)
      .field('clientEmail', other)
      .attach('file', Buffer.from('contenido'), 'doc.pdf')

    expect(res.status).toBe(403)
  })

  it('impide que un cliente descargue el documento de otro cliente', async () => {
    const ownerEmail = `owner-${Date.now()}@test.com`
    const ownerToken = await registerClient(ownerEmail)
    const upload = await request(app)
      .post('/api/documents')
      .set('Authorization', `Bearer ${ownerToken}`)
      .field('clientEmail', ownerEmail)
      .attach('file', Buffer.from('contenido'), 'doc.pdf')

    const intruderToken = await registerClient(`intruder-${Date.now()}@test.com`)

    const res = await request(app)
      .get(`/api/documents/${upload.body.id}/download`)
      .set('Authorization', `Bearer ${intruderToken}`)
    expect(res.status).toBe(403)
  })

  it('permite a la administradora descargar cualquier documento', async () => {
    const ownerEmail = `owner-${Date.now()}@test.com`
    const ownerToken = await registerClient(ownerEmail)
    const upload = await request(app)
      .post('/api/documents')
      .set('Authorization', `Bearer ${ownerToken}`)
      .field('clientEmail', ownerEmail)
      .attach('file', Buffer.from('contenido'), 'doc.pdf')

    const token = await adminToken()
    const res = await request(app)
      .get(`/api/documents/${upload.body.id}/download`)
      .set('Authorization', `Bearer ${token}`)
    expect(res.status).toBe(200)
  })
})
