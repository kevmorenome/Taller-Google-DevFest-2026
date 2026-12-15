import { useState } from 'react'
import type { ReactNode } from 'react'
import { conferences } from '../../data/conferences'
import { topicLabels } from '../../data/conferences/topics.data'
import { normalizeSearch } from '../../utils/search'
import { ConferenceContext } from './ConferenceContext'
import type { TopicFilter } from './ConferenceContext'

const technologies = [
  ...new Set(conferences.flatMap((conference) => conference.technologies)),
].sort((first, second) => first.localeCompare(second, 'es'))

const searchIndex = conferences.map((conference) => {
  const { report, speaker } = conference
  const text = normalizeSearch(
    [
      conference.type,
      conference.title,
      conference.shortTitle,
      conference.summary,
      topicLabels[conference.topic],
      speaker?.name,
      speaker?.role,
      ...conference.concepts,
      ...conference.technologies,
      report.overview,
      ...report.terms.map(({ term, definition }) => term + ' ' + definition),
      ...report.sections.flatMap(({ title, paragraphs, notes, diagram, table }) => [
        title,
        ...(paragraphs ?? []),
        ...(notes ?? []).flatMap(({ title, text }) => [title, text]),
        ...(diagram?.steps ?? []).flatMap(({ title, label, description }) => [
          title,
          label,
          description,
        ]),
        ...(table?.columns ?? []),
        ...(table?.rows ?? []).flat(),
      ]),
    ].join(' '),
  )

  return { conference, text }
})

export function ConferenceProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<TopicFilter>('all')
  const [technology, setTechnology] = useState('')
  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean)
  const results = searchIndex
    .filter(
      ({ conference, text }) =>
        (topic === 'all' || conference.topic === topic) &&
        (!technology || conference.technologies.includes(technology)) &&
        terms.every((term) => text.includes(term)),
    )
    .map(({ conference }) => conference)

  function clearFilters() {
    setQuery('')
    setTopic('all')
    setTechnology('')
  }

  return (
    <ConferenceContext.Provider
      value={{
        conferences,
        results,
        query,
        setQuery,
        topic,
        setTopic,
        technology,
        setTechnology,
        technologies,
        clearFilters,
      }}
    >
      {children}
    </ConferenceContext.Provider>
  )
}
