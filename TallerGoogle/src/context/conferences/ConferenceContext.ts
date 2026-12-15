import { createContext, useContext } from 'react'
import type { Conference, ConferenceTopic } from '../../models/conferences/Conference.model'

export type TopicFilter = ConferenceTopic | 'all'

interface ConferenceState {
  conferences: Conference[]
  results: Conference[]
  query: string
  setQuery: (query: string) => void
  topic: TopicFilter
  setTopic: (topic: TopicFilter) => void
  technology: string
  setTechnology: (technology: string) => void
  technologies: string[]
  clearFilters: () => void
}

export const ConferenceContext = createContext<ConferenceState | null>(null)

export function useConferences() {
  const context = useContext(ConferenceContext)
  if (!context) throw new Error('ConferenceProvider es necesario para consultar las conferencias.')
  return context
}
