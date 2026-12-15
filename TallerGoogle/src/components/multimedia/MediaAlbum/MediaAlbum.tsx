import { useId, useState } from 'react'
import { useMultimedia } from '../../../context/multimedia/MultimediaContext'
import type { MediaItem } from '../../../models/multimedia/MediaItem.model'
import { MediaCard } from '../MediaCard/MediaCard'
import styles from './MediaAlbum.module.css'

interface MediaAlbumProps {
  title: string
  items: MediaItem[]
  labels?: Map<string, string>
  limit?: number
  heading?: 'h2' | 'h3'
}

export function MediaAlbum({
  title,
  items,
  labels,
  limit,
  heading: Heading = 'h3',
}: MediaAlbumProps) {
  const { openMedia } = useMultimedia()
  const [expanded, setExpanded] = useState(false)
  const titleId = useId()
  const gridId = useId()
  if (!items.length) return null
  const visible = expanded ? items : items.slice(0, limit ?? items.length)

  return (
    <section className={styles.album} aria-labelledby={titleId}>
      <Heading id={titleId} className={styles.heading}>
        {title} <span>{items.length}</span>
      </Heading>
      <div className={styles.grid} id={gridId}>
        {visible.map((item) => (
          <MediaCard
            key={item.id}
            item={item}
            album={labels?.get(item.conferenceSlug ?? 'intro')}
            onOpen={() => openMedia(items, item.id)}
          />
        ))}
      </div>
      {limit !== undefined && items.length > limit && (
        <button
          type="button"
          className={styles.more}
          onClick={() => setExpanded(!expanded)}
          aria-controls={gridId}
          aria-expanded={expanded}
        >
          {expanded ? 'Ver menos fotografías' : `Ver las ${items.length} fotografías`}
        </button>
      )}
    </section>
  )
}
