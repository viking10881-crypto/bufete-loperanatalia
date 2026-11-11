import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Login from './Login'
import * as api from '@/lib/api'

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

function renderLogin() {
  return render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  )
}

describe('Login de administradora', () => {
  it('guarda el token y navega al enviar credenciales válidas', async () => {
    vi.spyOn(api, 'loginAdmin').mockResolvedValue({ token: 'tok-admin' })
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('Correo'), 'admin@test.com')
    await user.type(screen.getByLabelText('Contraseña'), 'demo12345')
    await user.click(screen.getByRole('button', { name: /entrar/i }))

    await waitFor(() => expect(localStorage.getItem('admin_token')).toBe('tok-admin'))
  })

  it('muestra un mensaje de error cuando las credenciales son inválidas', async () => {
    vi.spyOn(api, 'loginAdmin').mockRejectedValue(new Error('login_failed'))
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('Correo'), 'admin@test.com')
    await user.type(screen.getByLabelText('Contraseña'), 'incorrecta')
    await user.click(screen.getByRole('button', { name: /entrar/i }))

    expect(await screen.findByText(/correo o contraseña incorrectos/i)).toBeInTheDocument()
    expect(localStorage.getItem('admin_token')).toBeNull()
  })
})
