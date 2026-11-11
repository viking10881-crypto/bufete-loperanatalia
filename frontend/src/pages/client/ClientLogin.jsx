import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginClient, registerClient } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function ClientLogin() {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = mode === 'login'
        ? await loginClient({ email, password })
        : await registerClient({ email, password, name, phone })
      localStorage.setItem('client_token', result.token)
      localStorage.setItem('client_email', result.email)
      navigate('/portal')
    } catch (err) {
      setError(mode === 'login' ? 'Correo o contraseña incorrectos.' : (err.message || 'No se pudo crear la cuenta.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-paper-dim flex items-center justify-center px-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Portal de cliente</p>
          <h1 className="font-display text-2xl">{mode === 'login' ? 'Ingresar' : 'Crear cuenta'}</h1>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="client-name">Nombre</Label>
                  <Input id="client-name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="client-phone">Teléfono</Label>
                  <Input id="client-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <p className="text-xs text-ink/40">
                    Si ya tiene una cita agendada con nosotros, ingrese el teléfono que nos dio para activar su acceso.
                  </p>
                </div>
              </>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="client-email">Correo</Label>
              <Input
                id="client-email" type="email" placeholder="Correo" value={email}
                onChange={(e) => setEmail(e.target.value)} required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="client-password">Contraseña</Label>
              <Input
                id="client-password" type="password" placeholder="Contraseña" value={password}
                onChange={(e) => setPassword(e.target.value)} required minLength={mode === 'register' ? 8 : undefined}
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? 'Un momento…' : mode === 'login' ? 'Entrar' : 'Crear cuenta'}
            </Button>
          </form>
          <Button
            type="button"
            variant="link"
            className="w-full justify-center mt-4"
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
          >
            {mode === 'login' ? '¿No tiene cuenta? Regístrese' : '¿Ya tiene cuenta? Ingrese'}
          </Button>
          <Link to="/" className="text-xs text-ink/40 w-full text-center block mt-2 hover:text-ink">
            Volver al sitio
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
