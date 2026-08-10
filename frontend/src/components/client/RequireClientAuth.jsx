import { Navigate } from 'react-router-dom'

export default function RequireClientAuth({ children }) {
  const token = localStorage.getItem('client_token')
  if (!token) return <Navigate to="/portal/login" replace />
  return children
}
