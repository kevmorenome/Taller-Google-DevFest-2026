import { useEffect, useRef, useState } from 'react'
import { Download, VideoOff, X } from 'lucide-react'
import type { MediaItem, VideoItem } from '../../../models/multimedia/MediaItem.model'
import { PhotoImage } from './PhotoImage'
import styles from './MediaViewer.module.css'

interface MediaViewerProps {
  items: MediaItem[]
  selected: number
  onSelect: (index: number) => void
  onClose: () => void
}

function VideoPlayer({ video }: { video: VideoItem }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <p className={styles.unavailable} role="status">
      <VideoOff size={26} aria-hidden="true" /> No se pudo reproducir el video.
      <a className="button" href={video.file} download>
        Descargar el archivo original
      </a>
    </p>
  ) : (
    <video
      className={styles.image}
      controls
      playsInline
      preload="metadata"
      src={video.file}
      poster={video.poster}
      aria-label={'Video · ' + video.title}
      onError={() => setFailed(true)}
    >
      {video.captions && (
        <track kind="captions" label="Español" srcLang="es" src={video.captions} default />
      )}
      Tu navegador no puede reproducir este video.
    </video>
  )
}

export function MediaViewer({ items, selected, onSelect, onClose }: MediaViewerProps) {
  const viewer = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const item = items[selected]

  useEffect(() => {
    const dialog = viewer.current
    if (!dialog) return

    const opener = document.activeElement
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  function move(offset: number) {
    onSelect((selected + offset + items.length) % items.length)
  }

  return (
    <dialog
      ref={viewer}
      className={styles.dialog}
      aria-labelledby="viewer-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement || items.length < 2) return
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
      <div className={styles.frame}>
        <header className={styles.header}>
          <p className="eyebrow">{item.type === 'photo' ? 'Fotografía' : 'Video'}</p>
          <button
            type="button"
            ref={closeButton}
            onClick={onClose}
            className={styles.close}
            aria-label="Cerrar visor"
          >
            <X size={21} aria-hidden="true" />
          </button>
        </header>
        <figure>
          {item.type === 'photo' ? (
            <PhotoImage key={item.id} photo={item} eager className={styles.image} />
          ) : (
            <VideoPlayer key={item.id} video={item} />
          )}
          <figcaption className={styles.caption}>
            <h2 id="viewer-title" aria-live="polite">
              {item.title}
            </h2>
            {item.description && <p>{item.description}</p>}
            {item.credit && <p>Fotografía de {item.credit}</p>}
            {item.copies.map((copy) => (
              <a key={copy.file} className="text-link" href={copy.file} download={copy.name}>
                <Download size={15} aria-hidden="true" /> Copia del archivo original ({copy.name})
              </a>
            ))}
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div className={styles.controls}>
            <button type="button" className="button" onClick={() => move(-1)}>
              Anterior
            </button>
            <span>
              {selected + 1} de {items.length}
            </span>
            <button type="button" className="button" onClick={() => move(1)}>
              Siguiente
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}
