const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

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
  const res = await fetch(`${API_URL}/api/appointments`)
  if (!res.ok) throw new Error('fetch_failed')
  return res.json()
}

export async function fetchClients() {
  const res = await fetch(`${API_URL}/api/clients`)
  if (!res.ok) throw new Error('fetch_failed')
  return res.json()
}

export async function uploadDocument({ file, clientEmail, uploadedBy }) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('clientEmail', clientEmail)
  formData.append('uploadedBy', uploadedBy)
  const res = await fetch(`${API_URL}/api/documents`, { method: 'POST', body: formData })
  if (!res.ok) throw new Error('upload_failed')
  return res.json()
}

export async function fetchDocuments(email) {
  const url = email ? `${API_URL}/api/documents?email=${encodeURIComponent(email)}` : `${API_URL}/api/documents`
  const res = await fetch(url)
  if (!res.ok) throw new Error('fetch_failed')
  return res.json()
}

export function documentDownloadUrl(id) {
  return `${API_URL}/api/documents/${id}/download`
}

export async function fetchNotifications() {
  const res = await fetch(`${API_URL}/api/notifications`)
  if (!res.ok) throw new Error('fetch_failed')
  return res.json()
}

export async function fetchStats() {
  const res = await fetch(`${API_URL}/api/stats`)
  if (!res.ok) throw new Error('fetch_failed')
  return res.json()
}

export async function fetchPayments() {
  const res = await fetch(`${API_URL}/api/payments`)
  if (!res.ok) throw new Error('fetch_failed')
  return res.json()
}
