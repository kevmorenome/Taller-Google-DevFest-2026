export interface Reference {
  title: string
  publisher: string
  kind: 'primary' | 'related' | 'documentation'
  url?: string
  note?: string
}
