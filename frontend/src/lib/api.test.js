import { describe, it, expect, vi, beforeEach } from 'vitest'
import { loginAdmin, loginClient, fetchClients, documentDownloadUrl } from './api'

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }
}

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

describe('loginAdmin', () => {
  it('lanza un error cuando las credenciales son inválidas', async () => {
    global.fetch = vi.fn().mockResolvedValue(jsonResponse({ error: 'Credenciales inválidas' }, 401))
    await expect(loginAdmin({ email: 'a@a.com', password: 'mal' })).rejects.toThrow()
  })

  it('devuelve el token cuando las credenciales son válidas', async () => {
    global.fetch = vi.fn().mockResolvedValue(jsonResponse({ token: 'abc123' }))
    const result = await loginAdmin({ email: 'a@a.com', password: 'bien' })
    expect(result.token).toBe('abc123')
  })
})

describe('loginClient', () => {
  it('envía correo y contraseña al endpoint de clientes', async () => {
    global.fetch = vi.fn().mockResolvedValue(jsonResponse({ token: 'xyz' }))
    await loginClient({ email: 'c@c.com', password: '12345678' })
    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toContain('/api/auth/client/login')
    expect(JSON.parse(options.body)).toEqual({ email: 'c@c.com', password: '12345678' })
  })
})

describe('peticiones autenticadas', () => {
  it('adjunta el token guardado como encabezado Authorization', async () => {
    localStorage.setItem('admin_token', 'token-de-prueba')
    global.fetch = vi.fn().mockResolvedValue(jsonResponse([]))
    await fetchClients()
    const [, options] = global.fetch.mock.calls[0]
    expect(options.headers.Authorization).toBe('Bearer token-de-prueba')
  })

  it('borra las sesiones guardadas cuando el servidor responde 401', async () => {
    localStorage.setItem('admin_token', 'token-expirado')
    global.fetch = vi.fn().mockResolvedValue(jsonResponse({ error: 'No autenticado' }, 401))
    await expect(fetchClients()).rejects.toThrow()
    expect(localStorage.getItem('admin_token')).toBeNull()
  })
})

describe('documentDownloadUrl', () => {
  it('incluye el token como parámetro de consulta', () => {
    localStorage.setItem('client_token', 'tok-descarga')
    const url = documentDownloadUrl('doc-1')
    expect(url).toContain('/api/documents/doc-1/download')
    expect(url).toContain('token=tok-descarga')
  })

  it('no agrega el parámetro token si no hay sesión activa', () => {
    const url = documentDownloadUrl('doc-1')
    expect(url).not.toContain('token=')
  })
})
