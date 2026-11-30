import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { loginClient, registerClient } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import AuthLayout from '@/components/shared/AuthLayout'

export default function ClientLogin() {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const isLogin = mode === 'login'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = isLogin
        ? await loginClient({ email, password })
        : await registerClient({ email, password, name, phone })
      localStorage.setItem('client_token', result.token)
      localStorage.setItem('client_email', result.email)
      navigate('/portal', { replace: true })
    } catch (err) {
      setError(isLogin ? 'Correo o contraseña incorrectos.' : (err.message || 'No se pudo crear la cuenta.'))
    } finally {
      setLoading(false)
    }
  }

  if (localStorage.getItem('client_token')) return <Navigate to="/portal" replace />

  return (
    <AuthLayout
      eyebrow="Portal de cliente"
      aside="Sus citas, documentos y pagos, siempre a la mano y en un espacio privado."
    >
      <Card className="py-6">
        <CardHeader className="px-6">
          <p className="font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Portal de cliente</p>
          <h1 className="font-display text-2xl">{isLogin ? 'Ingresar' : 'Crear cuenta'}</h1>
          <CardDescription>
            {isLogin ? 'Bienvenido de nuevo. Ingrese con su correo.' : 'Regístrese para seguir su caso en línea.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="px-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="client-name">Nombre</Label>
                  <Input id="client-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required className="h-10" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="client-phone">Teléfono</Label>
                  <Input id="client-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-10" />
                  <p className="text-xs text-muted-foreground">
                    Si ya tiene una cita agendada con nosotros, ingrese el teléfono que nos dio para activar su acceso.
                  </p>
                </div>
              </>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="client-email">Correo</Label>
              <Input
                id="client-email" type="email" autoComplete="email" placeholder="nombre@correo.com" value={email}
                onChange={(e) => setEmail(e.target.value)} required className="h-10"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="client-password">Contraseña</Label>
              <Input
                id="client-password" type="password" placeholder="••••••••" value={password}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                onChange={(e) => setPassword(e.target.value)} required minLength={isLogin ? undefined : 8} className="h-10"
              />
              {!isLogin && <p className="text-xs text-muted-foreground">Mínimo 8 caracteres.</p>}
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" size="lg" className="h-10 w-full" disabled={loading}>
              {loading && <Loader2 className="animate-spin" />}
              {loading ? 'Un momento…' : isLogin ? 'Entrar' : 'Crear cuenta'}
            </Button>
          </form>
          <Button
            type="button"
            variant="link"
            className="mt-4 w-full justify-center"
            onClick={() => { setMode(isLogin ? 'register' : 'login'); setError('') }}
          >
            {isLogin ? '¿No tiene cuenta? Regístrese' : '¿Ya tiene cuenta? Ingrese'}
          </Button>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
