import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Loader2, LockKeyhole } from 'lucide-react'
import { loginAdmin } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import AuthLayout from '@/components/shared/AuthLayout'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token } = await loginAdmin({ email, password })
      localStorage.setItem('admin_token', token)
      navigate('/admin', { replace: true })
    } catch {
      setError('Correo o contraseña incorrectos.')
    } finally {
      setLoading(false)
    }
  }

  // Con sesión abierta no tiene sentido mostrar el formulario.
  if (localStorage.getItem('admin_token')) return <Navigate to="/admin" replace />

  return (
    <AuthLayout
      eyebrow="Panel administrativo"
      aside="Agenda, clientes, documentos y pagos del despacho en un solo lugar."
    >
      <Card className="py-6">
        <CardHeader className="px-6">
          <span className="mb-2 flex size-10 items-center justify-center rounded-full bg-ink text-paper">
            <LockKeyhole className="size-4" />
          </span>
          <p className="font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Panel privado</p>
          <h1 className="font-display text-2xl">Ingreso</h1>
          <CardDescription>Acceso exclusivo para la abogada.</CardDescription>
        </CardHeader>
        <CardContent className="px-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-email">Correo</Label>
              <Input
                id="admin-email" type="email" autoComplete="email" placeholder="nombre@correo.com" value={email}
                onChange={(e) => setEmail(e.target.value)} required className="h-10"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-password">Contraseña</Label>
              <Input
                id="admin-password" type="password" autoComplete="current-password" placeholder="••••••••" value={password}
                onChange={(e) => setPassword(e.target.value)} required className="h-10"
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" size="lg" className="h-10 w-full" disabled={loading}>
              {loading && <Loader2 className="animate-spin" />}
              {loading ? 'Ingresando…' : 'Entrar'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
