import { CalendarDays, FileText, MapPin } from 'lucide-react'
import { event, eventReference } from '../../../data/event.data'
import styles from './EventOverview.module.css'

export function EventOverview() {
  return (
    <section className={'shell ' + styles.overview} aria-label="Datos del evento">
      <div className={styles.item}>
        <CalendarDays size={20} aria-hidden="true" />
        <div>
          <span>Fecha</span>
          <time dateTime={event.dateTime}>{event.date}</time>
        </div>
      </div>
      <div className={styles.item}>
        <MapPin size={20} aria-hidden="true" />
        <div>
          <span>Sede</span>
          <p>{event.venue}</p>
        </div>
      </div>
      <a href={eventReference.url} target="_blank" rel="noreferrer" className="text-link">
        <FileText size={17} aria-hidden="true" /> Ficha del evento
        <span className="sr-only">, abre en otra pestaña</span>
      </a>
    </section>
  )
}
