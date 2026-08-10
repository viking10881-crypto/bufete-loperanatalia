export const services = [
  {
    id: 'fam',
    radicado: 'EXP-001',
    name: 'Derecho de familia',
    summary: 'Divorcios, custodia, cuotas de alimentos y sucesiones.',
    price: 80000,
    duration: '45 min',
  },
  {
    id: 'lab',
    radicado: 'EXP-002',
    name: 'Derecho laboral',
    summary: 'Despidos injustificados, liquidaciones y acoso laboral.',
    price: 80000,
    duration: '45 min',
  },
  {
    id: 'civ',
    radicado: 'EXP-003',
    name: 'Derecho civil y contratos',
    summary: 'Redacción, revisión y disputas contractuales.',
    price: 90000,
    duration: '45 min',
  },
  {
    id: 'con',
    radicado: 'EXP-004',
    name: 'Consulta general',
    summary: 'Orientación inicial para casos que no encajan arriba.',
    price: 60000,
    duration: '30 min',
  },
]

export const appointments = [
  { id: 1, client: 'Carla Ruiz', service: 'Derecho de familia', date: '2026-07-24', time: '15:00', modality: 'virtual', status: 'pagado', meetLink: 'https://meet.google.com/abc-defg-hij' },
  { id: 2, client: 'Jorge Peña', service: 'Derecho laboral', date: '2026-07-24', time: '16:30', modality: 'presencial', status: 'pendiente', meetLink: null },
  { id: 3, client: 'Laura Gómez', service: 'Derecho civil y contratos', date: '2026-07-25', time: '10:00', modality: 'virtual', status: 'pagado', meetLink: 'https://meet.google.com/klm-nopq-rst' },
  { id: 4, client: 'Andrés Salas', service: 'Consulta general', date: '2026-07-26', time: '09:00', modality: 'presencial', status: 'pagado', meetLink: null },
]

export const clients = [
  { id: 1, name: 'Carla Ruiz', email: 'carla.ruiz@mail.com', phone: '+57 300 123 4567', totalPaid: 80000, appointments: 1 },
  { id: 2, name: 'Jorge Peña', email: 'jorge.pena@mail.com', phone: '+57 301 555 2233', totalPaid: 0, appointments: 1 },
  { id: 3, name: 'Laura Gómez', email: 'laura.gomez@mail.com', phone: '+57 302 987 1122', totalPaid: 90000, appointments: 2 },
  { id: 4, name: 'Andrés Salas', email: 'andres.salas@mail.com', phone: '+57 304 456 7788', totalPaid: 60000, appointments: 1 },
]

export const payments = [
  { id: 'PAG-1042', client: 'Carla Ruiz', service: 'Derecho de familia', amount: 80000, date: '2026-07-22', method: 'Mercado Pago · Tarjeta', status: 'aprobado' },
  { id: 'PAG-1043', client: 'Laura Gómez', service: 'Derecho civil y contratos', amount: 90000, date: '2026-07-21', method: 'Mercado Pago · PSE', status: 'aprobado' },
  { id: 'PAG-1044', client: 'Andrés Salas', service: 'Consulta general', amount: 60000, date: '2026-07-20', method: 'Mercado Pago · Nequi', status: 'aprobado' },
  { id: 'PAG-1045', client: 'Jorge Peña', service: 'Derecho laboral', amount: 80000, date: '2026-07-24', method: 'Mercado Pago · Tarjeta', status: 'pendiente' },
]
