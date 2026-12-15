import { createContext, useContext } from 'react'
import type { MediaItem } from '../../models/multimedia/MediaItem.model'

export type MediaFilter = 'all' | MediaItem['type']

interface MultimediaState {
  type: MediaFilter
  setType: (type: MediaFilter) => void
  group: string
  setGroup: (group: string) => void
  results: MediaItem[]
  openMedia: (items: MediaItem[], selectedId: string) => void
}

export const MultimediaContext = createContext<MultimediaState | null>(null)

export function useMultimedia() {
  const context = useContext(MultimediaContext)
  if (!context) throw new Error('MultimediaProvider es necesario para consultar las evidencias.')
  return context
}
