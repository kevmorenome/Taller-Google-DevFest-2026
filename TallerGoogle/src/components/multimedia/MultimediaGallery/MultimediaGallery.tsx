import { Camera, ChevronDown, Images, Video } from 'lucide-react'
import { conferences } from '../../../data/conferences'
import { useMultimedia } from '../../../context/multimedia/MultimediaContext'
import { usePageTitle } from '../../../hooks/usePageTitle'
import { mediaItems } from '../../../services/multimedia/media.service'
import { PageIntro } from '../../shared/PageIntro/PageIntro'
import { MediaAlbum } from '../MediaAlbum/MediaAlbum'
import styles from './MultimediaGallery.module.css'

const types = [
  { value: 'all', label: 'Todo', icon: Images },
  { value: 'photo', label: 'Fotografías', icon: Camera },
  { value: 'video', label: 'Videos', icon: Video },
] as const
const labels = new Map(conferences.map(({ slug, shortTitle }) => [slug, shortTitle]))
labels.set('intro', 'Bienvenida al DevFest')
const copies = mediaItems.reduce((total, item) => total + item.copies.length, 0)

export function MultimediaGallery() {
  usePageTitle('Evidencias del evento')
  const { results, type, setType, group, setGroup } = useMultimedia()
  const photos = results.filter((item) => item.type === 'photo')
  const videos = results.filter((item) => item.type === 'video')

  return (
    <>
      <PageIntro
        label="Registro del equipo"
        title="Evidencias del evento"
        description="Fotografías y videos de la bienvenida, el taller y las tres conferencias del DevFest Bogotá 2026."
      />
      <div className={'shell ' + styles.gallery}>
        <div className={styles.toolbar}>
          <div className={styles.types} role="group" aria-label="Filtrar por tipo de evidencia">
            {types.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={type === value}
                onClick={() => setType(value)}
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <label className={styles.category}>
            <span>Sesión o actividad</span>
            <span className="select-field">
              <select
                className="field"
                value={group}
                onChange={(event) => setGroup(event.target.value)}
              >
                <option value="">Todo el evento</option>
                <option value="intro">Bienvenida y evento general</option>
                {conferences.map(({ slug, shortTitle }) => (
                  <option key={slug} value={slug}>
                    {shortTitle}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} aria-hidden="true" />
            </span>
          </label>
        </div>
        <p className={styles.count} role="status">
          {photos.length} {photos.length === 1 ? 'fotografía' : 'fotografías'} · {videos.length}{' '}
          {videos.length === 1 ? 'video' : 'videos'}
        </p>
        {!group && type === 'all' && copies > 0 && (
          <p className={styles.note}>
            Las {copies} copias idénticas del archivo del equipo se pueden descargar desde sus
            respectivas evidencias.
          </p>
        )}
        {results.length > 0 ? (
          <>
            <MediaAlbum title="Fotografías" items={photos} labels={labels} heading="h2" />
            <MediaAlbum title="Videos" items={videos} labels={labels} heading="h2" />
          </>
        ) : (
          <div className="empty-state">
            <Images size={30} aria-hidden="true" />
            <h2>No hay evidencias en esta selección</h2>
            <p>Cambia el formato o la sesión para ver otras evidencias.</p>
            <button
              className="button"
              type="button"
              onClick={() => {
                setType('all')
                setGroup('')
              }}
            >
              Quitar filtros
            </button>
          </div>
        )}
      </div>
    </>
  )
}
