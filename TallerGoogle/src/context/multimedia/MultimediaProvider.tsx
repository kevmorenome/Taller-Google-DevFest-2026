import { useState } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { MediaViewer } from '../../components/multimedia/MediaViewer/MediaViewer'
import type { MediaItem } from '../../models/multimedia/MediaItem.model'
import { mediaItems } from '../../services/multimedia/media.service'
import { MultimediaContext } from './MultimediaContext'
import type { MediaFilter } from './MultimediaContext'

interface ViewerSelection {
  route: string
  items: MediaItem[]
  index: number
}

export function MultimediaProvider({ children }: { children: ReactNode }) {
  const { key } = useLocation()
  const [type, setType] = useState<MediaFilter>('all')
  const [group, setGroup] = useState('')
  const [viewer, setViewer] = useState<ViewerSelection | null>(null)
  const results = mediaItems.filter(
    (item) =>
      (type === 'all' || type === item.type) &&
      (!group || (item.conferenceSlug ?? 'intro') === group),
  )

  if (viewer && viewer.route !== key) setViewer(null)

  function openMedia(items: MediaItem[], selectedId: string) {
    const index = items.findIndex(({ id }) => id === selectedId)
    if (index >= 0) setViewer({ items, index, route: key })
  }

  return (
    <MultimediaContext.Provider value={{ type, setType, group, setGroup, results, openMedia }}>
      {children}
      {viewer?.route === key && (
        <MediaViewer
          items={viewer.items}
          selected={viewer.index}
          onSelect={(index) => setViewer({ ...viewer, index })}
          onClose={() => setViewer(null)}
        />
      )}
    </MultimediaContext.Provider>
  )
}
