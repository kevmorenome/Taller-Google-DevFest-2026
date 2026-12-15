import { ArrowRight, Camera } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMultimedia } from '../../../context/multimedia/MultimediaContext'
import { conferences } from '../../../data/conferences'
import { event } from '../../../data/event.data'
import { usePageTitle } from '../../../hooks/usePageTitle'
import type { PhotoItem } from '../../../models/multimedia/MediaItem.model'
import { getConferenceCover, mediaItems } from '../../../services/multimedia/media.service'
import { ConferenceCard } from '../../conferences/ConferenceCard/ConferenceCard'
import { PhotoImage } from '../../multimedia/MediaViewer/PhotoImage'
import { EventOverview } from '../EventOverview/EventOverview'
import { Hero } from '../Hero/Hero'
import { SessionMap } from '../SessionMap/SessionMap'
import { TeamMembers } from '../TeamMembers/TeamMembers'
import styles from './Home.module.css'

const photos = conferences
  .map(({ slug }) => getConferenceCover(slug))
  .filter((item): item is PhotoItem => Boolean(item))
const totalPhotos = mediaItems.filter(({ type }) => type === 'photo').length
const totalVideos = mediaItems.length - totalPhotos

export function Home() {
  usePageTitle(event.title)
  const { openMedia } = useMultimedia()

  return (
    <>
      <Hero />
      <EventOverview />
      <div className={'shell ' + styles.context}>
        <section aria-labelledby="context-title">
          <h2 id="context-title">Del auditorio al informe técnico</h2>
          <p>
            Google Developer Groups reunió a la comunidad de desarrollo en la Universidad de La
            Sabana. A partir del taller y las tres conferencias a las que asistimos, documentamos
            cómo se diseñan estos sistemas, qué decisiones exige llevarlos a producción y cómo medir
            sus fallas.
          </p>
          <TeamMembers />
        </section>
        <SessionMap />
      </div>
      <section className={'shell ' + styles.sessions} aria-labelledby="session-title">
        <div className={styles.sectionHead}>
          <h2 id="session-title">El taller y las conferencias</h2>
          <Link to="/conferencias" className="text-link">
            Abrir explorador <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.cards}>
          {conferences.map((conference) => (
            <ConferenceCard key={conference.slug} conference={conference} compact />
          ))}
        </div>
      </section>
      <div className={'shell ' + styles.secondary}>
        <section className={styles.evidence} aria-labelledby="home-evidence-title">
          <p className="eyebrow">
            <Camera size={16} aria-hidden="true" /> Registro del equipo
          </p>
          <h2 id="home-evidence-title">Evidencias del evento</h2>
          <p>
            {totalPhotos} fotografías · {totalVideos} videos
          </p>
          {photos.length > 0 && (
            <div className={styles.previews}>
              {photos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  aria-label={'Ampliar ' + photo.title}
                  onClick={(event) => {
                    event.currentTarget.focus()
                    openMedia(photos, photo.id)
                  }}
                >
                  <PhotoImage photo={photo} />
                </button>
              ))}
            </div>
          )}
          <Link to="/multimedia" className="text-link">
            Abrir galería <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
        <section className={styles.synthesis} aria-labelledby="home-synthesis-title">
          <p className="eyebrow">Síntesis académica</p>
          <h2 id="home-synthesis-title">Conclusiones del equipo</h2>
          <p>
            Qué conecta la coordinación de agentes, la infraestructura, las interfaces y la
            confiabilidad en producción.
          </p>
          <Link to="/conclusiones" className="text-link">
            Leer conclusiones <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  )
}
