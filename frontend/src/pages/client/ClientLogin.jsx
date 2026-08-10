import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function ClientLogin() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('carla.ruiz@mail.com')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: reemplazar por autenticación real (JWT / magic link) contra el backend
    if (email && password) {
      localStorage.setItem('client_token', 'demo-token')
      localStorage.setItem('client_email', email)
      navigate('/portal')
    } else {
      setError('Ingrese correo y contraseña.')
    }
  }

  return (
    <div className="min-h-screen bg-paper-dim flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-sm p-8 border border-ink/10">
        <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Portal de cliente</p>
        <h1 className="font-display text-2xl mb-8">{mode === 'login' ? 'Ingresar' : 'Crear cuenta'}</h1>
        {mode === 'login' && (
          <p className="text-xs text-ink/50 bg-paper-dim px-3 py-2.5 mb-4">
            Acceso de demostración listo. Pulse “Entrar” para ver el perfil de Carla Ruiz.
          </p>
        )}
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
        <button type="submit" className="w-full bg-ink text-paper py-3 text-sm font-medium hover:bg-ink-light transition-colors mb-4">
          {mode === 'login' ? 'Entrar' : 'Crear cuenta'}
        </button>
        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          className="text-xs text-ink/50 w-full text-center hover:text-ink"
        >
          {mode === 'login' ? '¿No tiene cuenta? Regístrese' : '¿Ya tiene cuenta? Ingrese'}
        </button>
        <Link to="/" className="text-xs text-ink/40 w-full text-center block mt-4 hover:text-ink">
          Volver al sitio
        </Link>
      </form>
    </div>
  )
}
