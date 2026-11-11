import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NotificationsBell from './NotificationsBell'
import * as api from '../../lib/api'

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('NotificationsBell', () => {
  it('muestra la cantidad de notificaciones y las lista al abrir', async () => {
    vi.spyOn(api, 'fetchNotifications').mockResolvedValue([
      { id: '1', urgency: 'alta', message: 'Cita urgente con Carla' },
    ])
    const user = userEvent.setup()
    render(<NotificationsBell />)

    expect(await screen.findByText('1')).toBeInTheDocument()

    await user.click(screen.getByRole('button'))
    expect(await screen.findByText('Cita urgente con Carla')).toBeInTheDocument()
  })

  it('muestra un estado vacío cuando no hay notificaciones', async () => {
    vi.spyOn(api, 'fetchNotifications').mockResolvedValue([])
    const user = userEvent.setup()
    render(<NotificationsBell />)

    await user.click(screen.getByRole('button'))
    expect(await screen.findByText(/sin notificaciones pendientes/i)).toBeInTheDocument()
  })
})
