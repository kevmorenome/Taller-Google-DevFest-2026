import { conferences } from '../../data/conferences'
import { conferenceCovers, mediaMetadata } from '../../data/multimedia/media.data'
import type { MediaItem, PhotoItem } from '../../models/multimedia/MediaItem.model'

// Eager URL imports discover files at build time. The browser loads each asset only when displayed.
const imageFiles = import.meta.glob<string>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  {
    eager: true,
    query: '?url&no-inline',
    import: 'default',
  },
)
const videoFiles = import.meta.glob<string>(
  '/src/assets/videos/**/*.{mp4,webm,mov,vtt,MP4,WEBM,MOV,VTT}',
  { eager: true, query: '?url&no-inline', import: 'default' },
)
const posters = import.meta.glob<string>('/src/assets/posters/**/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
})
const root = '/src/assets/'
const groups = ['intro', ...conferences.map(({ slug }) => slug)]
const order = new Intl.Collator('es', { numeric: true })
const positions = new Map<string, number>()

export const mediaItems: MediaItem[] = Object.entries({ ...imageFiles, ...videoFiles })
  .sort(([first], [second]) => order.compare(first, second))
  .flatMap<MediaItem>(([path, file]) => {
    const id = path.slice(root.length)
    const [directory, group, ...relativeParts] = id.split('/')
    const relative = relativeParts.join('/')
    const isPhoto = directory === 'images' && /\.(jpe?g|png|webp)$/i.test(path)
    const isVideo = directory === 'videos' && /\.(mp4|webm|mov)$/i.test(path)
    if (!groups.includes(group) || relative.startsWith('copies/') || (!isPhoto && !isVideo))
      return []

    const conference = conferences.find(({ slug }) => slug === group)
    const album = conference?.shortTitle ?? 'Bienvenida al DevFest'
    const metadata = mediaMetadata[id]
    const positionKey = directory + '/' + group
    const position = (positions.get(positionKey) ?? 0) + 1
    positions.set(positionKey, position)
    const copies = (metadata?.copies ?? []).flatMap((copy) => {
      const copyPath = root + positionKey + '/' + copy
      const copyUrl = isPhoto ? imageFiles[copyPath] : videoFiles[copyPath]
      return copyUrl ? [{ file: copyUrl, name: copy.split('/').at(-1) ?? copy }] : []
    })
    const basic = {
      id,
      file,
      title: metadata?.title ?? `${isPhoto ? 'Fotografía' : 'Video'} ${position} · ${album}`,
      description: metadata?.description,
      conferenceSlug: conference?.slug,
      credit: group === 'intro' ? 'Gonzalo García' : undefined,
      copies,
    }
    if (isPhoto)
      return [{ ...basic, type: 'photo', alt: metadata?.alt ?? `Registro fotográfico de ${album}` }]
    return [
      {
        ...basic,
        type: 'video',
        standalone: relative.startsWith('preguntas/'),
        captions: videoFiles[path.replace(/\.[^.]+$/, '.vtt')],
        poster: posters[root + 'posters/' + group + '/' + relative + '.jpg'],
      },
    ]
  })
  .sort(
    (first, second) =>
      groups.indexOf(first.conferenceSlug ?? 'intro') -
      groups.indexOf(second.conferenceSlug ?? 'intro'),
  )

export function getConferenceCover(slug: string): PhotoItem | undefined {
  const coverId = `images/${slug}/${conferenceCovers[slug]}`
  const photos = mediaItems.filter(
    (item): item is PhotoItem => item.type === 'photo' && item.conferenceSlug === slug,
  )
  return photos.find(({ id }) => id === coverId) ?? photos[0]
}
