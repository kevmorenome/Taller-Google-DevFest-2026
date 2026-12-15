import { FileText, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { conferences } from '../../../data/conferences'
import { topicLabels } from '../../../data/conferences/topics.data'
import { usePageTitle } from '../../../hooks/usePageTitle'
import type { Conference } from '../../../models/conferences/Conference.model'
import { conferencePath, referenceHref } from '../../../utils/paths'
import { NotFound } from '../../shared/NotFound/NotFound'
import { ConferenceReport } from '../ConferenceReport/ConferenceReport'
import { TopicIcon } from '../TopicIcon'
import styles from './ConferenceDetail.module.css'

function Detail({
  conference,
  previous,
  next,
}: {
  conference: Conference
  previous?: Conference
  next?: Conference
}) {
  usePageTitle(conference.shortTitle)
  const { topic, title, speaker, type, source } = conference
  return (
    <div className={styles.detail} data-topic={topic}>
      <header className={'shell ' + styles.header}>
        <nav aria-label="Ruta de navegación" className={styles.breadcrumb}>
          <Link to="/conferencias">Conferencias</Link>
          <span aria-hidden="true">/</span>
          <span>{conference.shortTitle}</span>
        </nav>
        <p className={'eyebrow ' + styles.label}>
          <TopicIcon topic={topic} size={19} /> {type} · {topicLabels[topic]}
        </p>
        <h1>{title}</h1>
        <div className={styles.byline}>
          {speaker && (
            <div className={styles.speaker}>
              <UserRound size={20} aria-hidden="true" />
              <div>
                <strong>{speaker.name}</strong>
                <p>
                  {speaker.role}
                  {speaker.attribution && ' · ' + speaker.attribution}
                </p>
              </div>
            </div>
          )}
          {source.url ? (
            <a className="button" href={referenceHref(source.url)} target="_blank" rel="noreferrer">
              <FileText size={17} aria-hidden="true" /> Consultar fuente original
              <span className="sr-only">, abre en otra pestaña</span>
            </a>
          ) : (
            <Link className="button" to="#fuentes">
              <FileText size={17} aria-hidden="true" /> Ver referencia del PDF
            </Link>
          )}
        </div>
      </header>
      <ConferenceReport conference={conference} />
      <nav className={'shell ' + styles.pagination} aria-label="Navegación entre informes">
        {previous ? (
          <Link to={conferencePath(previous.slug)} data-topic={previous.topic}>
            <span>Informe anterior</span>
            <strong>
              <TopicIcon topic={previous.topic} size={20} /> {previous.shortTitle}
            </strong>
          </Link>
        ) : (
          <Link to="/conferencias">
            <span>Explorador</span>
            <strong>Ver las cuatro conferencias</strong>
          </Link>
        )}
        {next ? (
          <Link to={conferencePath(next.slug)} data-topic={next.topic}>
            <span>Informe siguiente</span>
            <strong>
              <TopicIcon topic={next.topic} size={20} /> {next.shortTitle}
            </strong>
          </Link>
        ) : (
          <Link to="/conclusiones">
            <span>Síntesis académica</span>
            <strong>Leer conclusiones del equipo</strong>
          </Link>
        )}
      </nav>
    </div>
  )
}

export function ConferenceDetail() {
  const { slug } = useParams()
  const index = conferences.findIndex((item) => item.slug === slug)
  if (index === -1) return <NotFound report />

  return (
    <Detail
      key={slug}
      conference={conferences[index]}
      previous={conferences[index - 1]}
      next={conferences[index + 1]}
    />
  )
}
