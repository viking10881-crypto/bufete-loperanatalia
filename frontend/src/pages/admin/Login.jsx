import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: reemplazar por llamada real a /api/admin/login
    if (email && password) {
      localStorage.setItem('admin_token', 'demo-token')
      navigate('/admin')
    } else {
      setError('Ingrese correo y contraseña.')
    }
  }

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="bg-paper w-full max-w-sm p-8">
        <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Panel privado</p>
        <h1 className="font-display text-2xl mb-8">Ingreso</h1>
        <div className="space-y-3 mb-6">
          <input
            type="email" placeholder="Correo" value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-ink/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-brass"
          />
          <input
            type="password" placeholder="Contraseña" value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-ink/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-brass"
          />
        </div>
        {error && <p className="text-wine text-sm mb-4">{error}</p>}
        <button type="submit" className="w-full bg-ink text-paper py-3 text-sm font-medium hover:bg-ink-light transition-colors">
          Entrar
        </button>
      </form>
    </div>
  )
}
