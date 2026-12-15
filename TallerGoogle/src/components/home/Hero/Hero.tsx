import { ArrowUpRight, Camera, Maximize2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMultimedia } from '../../../context/multimedia/MultimediaContext'
import type { PhotoItem } from '../../../models/multimedia/MediaItem.model'
import { mediaItems } from '../../../services/multimedia/media.service'
import { PhotoImage } from '../../multimedia/MediaViewer/PhotoImage'
import styles from './Hero.module.css'

const welcomePhotos = mediaItems.filter(
  (item): item is PhotoItem => item.type === 'photo' && !item.conferenceSlug,
)
const cover = welcomePhotos.find(({ id }) => id === 'images/intro/foto1.jpg') ?? welcomePhotos[0]

export function Hero() {
  const { openMedia } = useMultimedia()
  return (
    <section className={'shell ' + styles.hero} aria-labelledby="home-title">
      <div className={styles.intro}>
        <p className={'eyebrow ' + styles.label}>Cuaderno académico de campo</p>
        <h1 id="home-title">
          DevFest
          <br /> Bogotá <span>2026</span>
        </h1>
        <p className={styles.description}>
          Cuatro informes técnicos sobre cómo se coordinan, despliegan y evalúan los agentes de IA,
          y cómo sus decisiones llegan a una interfaz.
        </p>
        <div className={styles.actions}>
          <Link className="button button--primary" to="/conferencias">
            Explorar informes <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link className="button" to="/multimedia">
            <Camera size={18} aria-hidden="true" /> Ver evidencias
          </Link>
        </div>
      </div>
      {cover && (
        <figure className={styles.cover}>
          <button
            type="button"
            className={styles.coverButton}
            aria-label="Ampliar fotos de la bienvenida"
            onClick={(event) => {
              event.currentTarget.focus()
              openMedia(welcomePhotos, cover.id)
            }}
          >
            <PhotoImage photo={cover} eager className={styles.coverImage} />
            <span className={styles.zoom}>
              <Maximize2 size={21} aria-hidden="true" />
            </span>
          </button>
          <figcaption className={styles.caption}>
            <span>Bienvenida al DevFest</span>
            <span>Foto de Gonzalo García</span>
          </figcaption>
        </figure>
      )}
    </section>
  )
}
