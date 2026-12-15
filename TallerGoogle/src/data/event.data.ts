import type { Reference } from '../models/references/Reference.model'

export const event = {
  title: 'DevFest Bogotá 2026',
  date: '28 de noviembre de 2026',
  dateTime: '2026-11-28',
  venue: 'Universidad de La Sabana, Chía',
}

export const eventReference: Reference = {
  title: event.title,
  publisher: 'GDG Bogotá',
  kind: 'related',
  url: 'https://gdg.community.dev/events/details/google-gdg-bogota-presents-devfest-bogota-2026/',
  note: 'Ficha del evento con la fecha, la sede y el contexto de la jornada.',
}
