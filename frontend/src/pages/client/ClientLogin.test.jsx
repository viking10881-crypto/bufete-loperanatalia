import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ClientLogin from './ClientLogin'
import * as api from '@/lib/api'

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

function renderPage() {
  return render(
    <MemoryRouter>
      <ClientLogin />
    </MemoryRouter>
  )
}

describe('Login/registro de clientes', () => {
  it('inicia sesión y guarda el correo y el token', async () => {
    vi.spyOn(api, 'loginClient').mockResolvedValue({ token: 'tok-cliente', email: 'c@c.com', name: 'Cliente' })
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Correo'), 'c@c.com')
    await user.type(screen.getByLabelText('Contraseña'), 'clavesegura123')
    await user.click(screen.getByRole('button', { name: /entrar/i }))

    await waitFor(() => expect(localStorage.getItem('client_token')).toBe('tok-cliente'))
    expect(localStorage.getItem('client_email')).toBe('c@c.com')
  })

  it('cambia a modo de registro y muestra el campo de nombre', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: /no tiene cuenta/i }))

    expect(screen.getByLabelText('Nombre')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /crear cuenta/i })).toBeInTheDocument()
  })

  it('muestra el error devuelto por el servidor al registrarse', async () => {
    vi.spyOn(api, 'registerClient').mockRejectedValue(new Error('Ya existe una cuenta con este correo. Inicia sesión.'))
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: /no tiene cuenta/i }))
    await user.type(screen.getByLabelText('Nombre'), 'Cliente')
    await user.type(screen.getByLabelText('Correo'), 'repetido@test.com')
    await user.type(screen.getByLabelText('Contraseña'), 'clavesegura123')
    await user.click(screen.getByRole('button', { name: /crear cuenta/i }))

    expect(await screen.findByText(/ya existe una cuenta/i)).toBeInTheDocument()
  })
})
