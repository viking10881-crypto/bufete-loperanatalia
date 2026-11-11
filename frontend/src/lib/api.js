const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

function authToken() {
  return localStorage.getItem('admin_token') || localStorage.getItem('client_token') || ''
}

function authHeaders() {
  const token = authToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...authHeaders(), ...options.headers },
  })
  if (res.status === 401) {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('client_token')
    localStorage.removeItem('client_email')
  }
  if (!res.ok) throw new Error(`request_failed_${res.status}`)
  return res.json()
}

export async function loginAdmin({ email, password }) {
  const res = await fetch(`${API_URL}/api/auth/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('login_failed')
  return res.json() // { token }
}

export async function loginClient({ email, password }) {
  const res = await fetch(`${API_URL}/api/auth/client/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('login_failed')
  return res.json() // { token, email, name }
}

export async function registerClient({ email, password, name, phone }) {
  const res = await fetch(`${API_URL}/api/auth/client/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name, phone }),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || 'register_failed')
  }
  return res.json() // { token, email, name }
}

export async function createBookingPreference({ service, modality, date, time, client }) {
  const res = await fetch(`${API_URL}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ service, modality, date, time, client }),
  })
  if (!res.ok) throw new Error('booking_failed')
  return res.json() // { bookingId, initPoint }
}

export async function fetchAppointments() {
  return request('/api/appointments')
}

export async function fetchClients() {
  return request('/api/clients')
}

export async function uploadDocument({ file, clientEmail, uploadedBy }) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('clientEmail', clientEmail)
  formData.append('uploadedBy', uploadedBy)
  const res = await fetch(`${API_URL}/api/documents`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  })
  if (!res.ok) throw new Error('upload_failed')
  return res.json()
}

export async function fetchDocuments(email) {
  const url = email ? `/api/documents?email=${encodeURIComponent(email)}` : '/api/documents'
  return request(url)
}

export function documentDownloadUrl(id) {
  const token = authToken()
  return `${API_URL}/api/documents/${id}/download${token ? `?token=${encodeURIComponent(token)}` : ''}`
}

export async function fetchNotifications() {
  return request('/api/notifications')
}

export async function fetchStats() {
  return request('/api/stats')
}

export async function fetchPayments() {
  return request('/api/payments')
}
