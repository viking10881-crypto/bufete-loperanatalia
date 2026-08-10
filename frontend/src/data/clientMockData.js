export const demoClient = {
  name: 'Carla Ruiz',
  email: 'carla.ruiz@mail.com',
  phone: '+57 300 123 4567',
}

export const clientAppointments = [
  {
    id: 1,
    service: 'Derecho de familia',
    date: '2026-07-28',
    time: '15:00',
    modality: 'virtual',
    status: 'pagado',
    meetLink: 'https://meet.google.com/abc-defg-hij',
    lawyer: 'Natalia López',
  },
  {
    id: 2,
    service: 'Consulta general',
    date: '2026-06-10',
    time: '10:00',
    modality: 'presencial',
    status: 'completada',
    meetLink: null,
    lawyer: 'Natalia López',
  },
  {
    id: 3,
    service: 'Derecho civil y contratos',
    date: '2026-05-14',
    time: '14:00',
    modality: 'virtual',
    status: 'completada',
    meetLink: null,
    lawyer: 'Natalia López',
  },
]

export const clientDocuments = [
  { id: 1, name: 'Poder especial.pdf', size: '212 KB', sharedBy: 'Natalia López', date: '2026-07-20' },
  { id: 2, name: 'Cédula.png', size: '1.1 MB', sharedBy: 'Carla Ruiz', date: '2026-07-18' },
]

export const clientPayments = [
  { id: 'PAG-1042', service: 'Derecho de familia', amount: 80000, date: '2026-07-22', method: 'Mercado Pago · Tarjeta', status: 'aprobado' },
  { id: 'PAG-0988', service: 'Derecho civil y contratos', amount: 90000, date: '2026-05-12', method: 'Mercado Pago · PSE', status: 'aprobado' },
]
