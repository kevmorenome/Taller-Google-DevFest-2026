import { BookOpen, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { topicLabels } from '../../../data/conferences/topics.data'
import type { Conference } from '../../../models/conferences/Conference.model'
import { getConferenceCover } from '../../../services/multimedia/media.service'
import { PhotoImage } from '../../multimedia/MediaViewer/PhotoImage'
import { conferencePath, referenceHref } from '../../../utils/paths'
import { TopicIcon } from '../TopicIcon'
import styles from './ConferenceCard.module.css'

export function ConferenceCard({
  conference,
  compact = false,
}: {
  conference: Conference
  compact?: boolean
}) {
  const { slug, title, shortTitle, topic, concepts, technologies, summary, speaker, type, source } =
    conference
  const cover = getConferenceCover(slug)
  const sourcePath = conferencePath(slug) + '#fuentes'

  return (
    <article className={styles.card} data-topic={topic} data-compact={compact}>
      {cover && (
        <div className={styles.cover}>
          <PhotoImage photo={cover} className={styles.coverImage} />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.category}>
          <span className={styles.icon}>
            <TopicIcon topic={topic} />
          </span>
          <p className="eyebrow">
            {type} · {topicLabels[topic]}
          </p>
        </div>
        <h3>
          <Link to={conferencePath(slug)}>{compact ? shortTitle : title}</Link>
        </h3>
        {!compact && speaker && (
          <p className={styles.author}>
            {speaker.name}
            {speaker.attribution && ' · ' + speaker.attribution}
          </p>
        )}
        <p className={styles.summary}>{summary}</p>
        {!compact && (
          <>
            <ul className={styles.tags} aria-label="Conceptos principales">
              {concepts.map((concept) => (
                <li key={concept}>{concept}</li>
              ))}
            </ul>
            <p className={styles.technologies}>
              <strong>Tecnologías</strong> {technologies.join(' · ')}
            </p>
          </>
        )}
        <div className={styles.actions}>
          <Link
            to={conferencePath(slug)}
            className="text-link"
            aria-label={'Leer informe de ' + shortTitle}
          >
            <BookOpen size={16} aria-hidden="true" /> Leer informe
          </Link>
          {!compact &&
            (source.url ? (
              <a
                href={referenceHref(source.url)}
                target="_blank"
                rel="noreferrer"
                className={styles.source}
              >
                <FileText size={16} aria-hidden="true" /> Fuente original
                <span className="sr-only"> de {shortTitle}, abre en otra pestaña</span>
              </a>
            ) : (
              <Link to={sourcePath} className={styles.source}>
                <FileText size={16} aria-hidden="true" /> Información del PDF
              </Link>
            ))}
        </div>
      </div>
    </article>
  )
}
