import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarX2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import AppointmentItem from '@/components/client/AppointmentItem'
import { clientAppointments } from '../../data/clientMockData'
import { fetchAppointments } from '../../lib/api'

export default function ClientAppointments() {
  const [appointments, setAppointments] = useState(clientAppointments)
  const [filter, setFilter] = useState('todas')

  useEffect(() => {
    const email = localStorage.getItem('client_email')
    fetchAppointments()
      .then((items) => {
        const own = items.filter((item) => item.email === email)
        if (own.length) setAppointments(own)
      })
      .catch(() => {})
  }, [])

  const rows = appointments.filter((a) =>
    filter === 'todas' ? true : filter === 'proximas' ? a.status !== 'completada' : a.status === 'completada'
  )

  return (
    <div>
      <PageHeader
        eyebrow="Agenda"
        title="Mis citas"
        actions={
          <Button render={<Link to="/portal/agendar" />}>
            <Plus /> Agendar nueva cita
          </Button>
        }
      />

      <Tabs value={filter} onValueChange={setFilter} className="mb-4">
        <TabsList>
          <TabsTrigger value="todas" className="px-3">Todas</TabsTrigger>
          <TabsTrigger value="proximas" className="px-3">Próximas</TabsTrigger>
          <TabsTrigger value="completadas" className="px-3">Completadas</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="py-0">
        {rows.length === 0 ? (
          <EmptyState
            icon={CalendarX2}
            title="No hay citas en esta vista"
            action={<Button variant="outline" size="sm" render={<Link to="/portal/agendar" />}>Agendar una cita</Button>}
          />
        ) : (
          <ul className="divide-y">
            {rows.map((a) => <AppointmentItem key={a.id} appointment={a} />)}
          </ul>
        )}
      </Card>
    </div>
  )
}
