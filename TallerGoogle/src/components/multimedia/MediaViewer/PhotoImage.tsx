import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import type { PhotoItem } from '../../../models/multimedia/MediaItem.model'
import styles from './MediaViewer.module.css'

export function PhotoImage({
  photo,
  className,
  eager = false,
}: {
  photo: PhotoItem
  className?: string
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span
      className={[styles.unavailable, className].filter(Boolean).join(' ')}
      role="img"
      aria-label={'Imagen no disponible. ' + photo.alt}
    >
      <ImageOff size={29} aria-hidden="true" />
      <span>Imagen no disponible</span>
    </span>
  ) : (
    <img
      className={className}
      src={photo.file}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
