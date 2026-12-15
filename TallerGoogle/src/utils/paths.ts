export function conferencePath(slug: string) {
  return '/conferencias/' + slug
}

export function publicFile(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}

export function referenceHref(url: string) {
  return url.startsWith('/') && !url.startsWith('//') ? publicFile(url) : url
}
