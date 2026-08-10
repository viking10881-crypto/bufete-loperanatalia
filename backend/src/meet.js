// Genera un enlace de Google Meet para citas virtuales.
//
// Para producción: configura una cuenta de servicio de Google Cloud con
// acceso a Google Calendar API, y crea un evento con conferenceData.
// Aquí dejamos un stub funcional que simula el enlace mientras se
// conecta la cuenta real de Google de la abogada.
//
// Ver: https://developers.google.com/calendar/api/guides/create-events#video-conferencing

export async function createMeetLink({ bookingId, date, time, clientName }) {
  if (process.env.GOOGLE_CALENDAR_ENABLED === 'true') {
    // TODO: implementar con googleapis una vez la abogada conecte su cuenta:
    // const calendar = google.calendar({ version: 'v3', auth })
    // const event = await calendar.events.insert({
    //   calendarId: 'primary',
    //   conferenceDataVersion: 1,
    //   requestBody: {
    //     summary: `Consulta con ${clientName}`,
    //     start: { dateTime: `${date}T${time}:00`, timeZone: 'America/Bogota' },
    //     end: { ... },
    //     conferenceData: { createRequest: { requestId: bookingId } },
    //   },
    // })
    // return event.data.hangoutLink
    throw new Error('Google Calendar aún no está conectado')
  }

  // Placeholder mientras se conecta la cuenta real
  return `https://meet.google.com/demo-${bookingId.slice(0, 8)}`
}
