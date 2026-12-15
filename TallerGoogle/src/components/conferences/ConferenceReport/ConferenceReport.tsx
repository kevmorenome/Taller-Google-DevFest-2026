import { useId, useRef } from 'react'
import { ChevronDown, List } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useReadingProgress } from '../../../hooks/useReadingProgress'
import type { Conference } from '../../../models/conferences/Conference.model'
import type { ReportSection, ReportTable } from '../../../models/conferences/TechnicalReport.model'
import { mediaItems } from '../../../services/multimedia/media.service'
import { MediaAlbum } from '../../multimedia/MediaAlbum/MediaAlbum'
import { ReferenceList } from '../../shared/ReferenceList/ReferenceList'
import { ReportActivity } from '../ReportActivity/ReportActivity'
import { TechnicalDiagram } from '../TechnicalDiagram/TechnicalDiagram'
import styles from './ConferenceReport.module.css'

function DataTable({ table }: { table: ReportTable }) {
  const captionId = useId()
  return (
    <div className={styles.scrollTable} tabIndex={0} role="region" aria-labelledby={captionId}>
      <table>
        <caption id={captionId}>{table.caption}</caption>
        <thead>
          <tr>
            {table.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((cell, index) => (
                <td key={table.columns[index + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ContentSection({ section }: { section: ReportSection }) {
  return (
    <section
      className={styles.section}
      id={section.id}
      tabIndex={-1}
      aria-labelledby={section.id + '-title'}
    >
      <h2 id={section.id + '-title'}>{section.title}</h2>
      {section.source && <p className={styles.sourceTag}>{section.source}</p>}
      {section.perspective && (
        <p className={styles.perspective}>
          {section.perspective === 'academic' ? 'Análisis del equipo' : 'Observaciones del equipo'}
        </p>
      )}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.diagram && <TechnicalDiagram diagram={section.diagram} />}
      {section.code && (
        <figure className={styles.code}>
          <figcaption>{section.code.label}</figcaption>
          <pre>
            <code>{section.code.text}</code>
          </pre>
        </figure>
      )}
      {section.notes?.map(({ title, text }) => (
        <details className={styles.disclosure} key={title}>
          <summary>
            <span>{title}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>{text}</p>
        </details>
      ))}
      {section.table && <DataTable table={section.table} />}
    </section>
  )
}

export function ConferenceReport({ conference }: { conference: Conference }) {
  const article = useRef<HTMLElement>(null)
  const { percent, current } = useReadingProgress(article)
  const { report, source, readings } = conference
  const evidence = mediaItems.filter(({ conferenceSlug }) => conferenceSlug === conference.slug)
  const photos = evidence.filter((item) => item.type === 'photo')
  const videos = evidence.filter((item) => item.type === 'video' && !item.standalone)
  const standalone = evidence.filter((item) => item.type === 'video' && item.standalone)
  const contents = [
    { id: 'resumen', title: 'Resumen ejecutivo' },
    ...report.sections.map(({ id, title }) => ({ id, title })),
    ...(report.activity ? [{ id: 'actividad', title: 'Exploración interactiva' }] : []),
    { id: 'glosario', title: 'Glosario' },
    { id: 'evidencias', title: 'Evidencias de la sesión' },
    { id: 'fuentes', title: 'Fuentes y referencias' },
  ]

  return (
    <div className={'shell ' + styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.tracker}>
          <div>
            <span>Progreso de lectura</span>
            <strong>{percent} %</strong>
          </div>
          <progress value={percent} max={100} aria-label="Progreso de lectura" />
        </div>
        <nav className={styles.contents} aria-label="Índice del informe">
          <p>
            <List size={18} aria-hidden="true" /> En este informe
          </p>
          <ul>
            {contents.map(({ id, title }) => (
              <li key={id}>
                <Link to={'#' + id} aria-current={id === current ? 'location' : undefined}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <article
        className={styles.article}
        ref={article}
        aria-label={'Informe técnico de ' + conference.shortTitle}
      >
        <section
          className={styles.overview}
          id="resumen"
          tabIndex={-1}
          aria-labelledby="resumen-title"
        >
          <h2 id="resumen-title">Resumen ejecutivo</h2>
          <p>{report.overview}</p>
          <ul className={styles.concepts} aria-label="Conceptos principales">
            {conference.concepts.map((concept) => (
              <li key={concept}>{concept}</li>
            ))}
          </ul>
        </section>
        {report.sections.map((section) => (
          <ContentSection key={section.id} section={section} />
        ))}
        {report.activity && (
          <section
            className={styles.section}
            id="actividad"
            tabIndex={-1}
            aria-labelledby="actividad-title"
          >
            <h2 id="actividad-title">Exploración interactiva</h2>
            <ReportActivity activity={report.activity} />
          </section>
        )}
        <section
          className={styles.section}
          id="glosario"
          tabIndex={-1}
          aria-labelledby="glosario-title"
        >
          <h2 id="glosario-title">Glosario</h2>
          {report.terms.map(({ term, definition }) => (
            <details className={styles.disclosure} key={term}>
              <summary>
                <span>{term}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{definition}</p>
            </details>
          ))}
        </section>
        <section
          className={styles.section}
          id="evidencias"
          tabIndex={-1}
          aria-labelledby="evidencias-title"
        >
          <h2 id="evidencias-title">Evidencias de la sesión</h2>
          {evidence.length ? (
            <>
              <MediaAlbum title="Fotografías" items={photos} limit={6} />
              <MediaAlbum title="Videos de la sesión" items={videos} />
              <MediaAlbum title="Ronda de preguntas del taller" items={standalone} />
            </>
          ) : (
            <p>El equipo aún no ha registrado evidencias de esta sesión.</p>
          )}
          <Link className={styles.galleryLink} to="/multimedia">
            Consultar la galería del evento
          </Link>
        </section>
        <section
          className={styles.section}
          id="fuentes"
          tabIndex={-1}
          aria-labelledby="fuentes-title"
        >
          <h2 id="fuentes-title">Fuentes y referencias</h2>
          <ReferenceList references={[source, ...readings]} />
        </section>
      </article>
    </div>
  )
}
