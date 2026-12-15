import { Maximize2, Play, Video } from 'lucide-react'
import type { MediaItem } from '../../../models/multimedia/MediaItem.model'
import { PhotoImage } from '../MediaViewer/PhotoImage'
import styles from './MediaCard.module.css'

export function MediaCard({
  item,
  album,
  onOpen,
}: {
  item: MediaItem
  album?: string
  onOpen: () => void
}) {
  const isPhoto = item.type === 'photo'
  const ActionIcon = isPhoto ? Maximize2 : Play
  return (
    <figure className={styles.card}>
      <button
        className={styles.preview}
        type="button"
        aria-label={(isPhoto ? 'Ampliar ' : 'Reproducir ') + item.title}
        onClick={(event) => {
          event.currentTarget.focus()
          onOpen()
        }}
      >
        {isPhoto ? (
          <PhotoImage photo={item} className={styles.image} />
        ) : item.poster ? (
          <img src={item.poster} alt="" loading="lazy" decoding="async" className={styles.image} />
        ) : (
          <Video size={36} aria-hidden="true" />
        )}
        <span className={styles.action}>
          <ActionIcon size={19} aria-hidden="true" />
        </span>
      </button>
      <figcaption className={styles.caption}>
        {album && <p className={styles.album}>{album}</p>}
        <p className={styles.title}>{item.title}</p>
        {item.description && <p className={styles.description}>{item.description}</p>}
      </figcaption>
    </figure>
  )
}
