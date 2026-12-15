export interface MediaMetadata {
  title?: string
  description?: string
  alt?: string
  copies?: string[]
}

interface MediaBase {
  id: string
  file: string
  title: string
  description?: string
  conferenceSlug?: string
  credit?: string
  copies: { file: string; name: string }[]
}

export interface PhotoItem extends MediaBase {
  type: 'photo'
  alt: string
}

export interface VideoItem extends MediaBase {
  type: 'video'
  poster?: string
  captions?: string
  standalone: boolean
}

export type MediaItem = PhotoItem | VideoItem
