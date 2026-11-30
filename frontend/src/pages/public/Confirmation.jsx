import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle2, Info, RotateCcw, UserRound, XCircle, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function Confirmation() {
  const [params] = useSearchParams()
  const status = params.get('status') || 'approved'
  const isDemo = params.get('demo') === '1'
  const booking = params.get('booking')
  const approved = status === 'approved'

  return (
    <div className="bg-paper-dim/50 px-6 py-20">
      <Card className="mx-auto max-w-lg py-10 text-center">
        <CardContent className="flex flex-col items-center px-8">
          {approved ? (
            <span className="mb-6 flex size-14 items-center justify-center rounded-full bg-olive-bg text-olive">
              <CheckCircle2 className="size-7" />
            </span>
          ) : (
            <span className="mb-6 flex size-14 items-center justify-center rounded-full bg-wine-bg text-wine">
              <XCircle className="size-7" />
            </span>
          )}

          <p className={`mb-3 font-mono text-xs tracking-[0.25em] uppercase ${approved ? 'text-olive' : 'text-wine'}`}>
            {approved ? 'Expediente confirmado' : 'Pago no completado'}
          </p>
          <h1 className="mb-3 font-display text-3xl">
            {approved ? 'Su cita ha sido agendada' : 'Algo no salió bien'}
          </h1>
          <p className="mb-6 text-muted-foreground">
            {approved
              ? 'Recibirá un correo con el detalle de su cita. Si es virtual, incluirá el enlace de Google Meet para el día de la consulta.'
              : 'Su pago no pudo procesarse. No se realizó ningún cobro; puede intentarlo de nuevo.'}
          </p>

          {approved && booking && (
            <p className="mb-6 rounded-md border bg-secondary px-4 py-2 font-mono text-xs">
              Radicado · {booking}
            </p>
          )}

          {approved && isDemo && (
            <Alert className="mb-6 text-left">
              <Info />
              <AlertDescription>Pago simulado correctamente para esta demostración.</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            {approved ? (
              <>
                <Button size="lg" render={<Link to="/portal" />}>
                  <UserRound /> Ir a mi portal
                </Button>
                <Button size="lg" variant="outline" render={<Link to="/" />}>
                  <Home /> Volver al inicio
                </Button>
              </>
            ) : (
              <Button size="lg" render={<Link to="/agendar" />}>
                <RotateCcw /> Volver a agendar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
