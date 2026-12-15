import { ChevronDown, Search, SearchX } from 'lucide-react'
import { useConferences } from '../../../context/conferences/ConferenceContext'
import { topicLabels } from '../../../data/conferences/topics.data'
import { usePageTitle } from '../../../hooks/usePageTitle'
import { PageIntro } from '../../shared/PageIntro/PageIntro'
import { ConferenceCard } from '../ConferenceCard/ConferenceCard'
import { TopicIcon } from '../TopicIcon'
import styles from './ConferenceList.module.css'

export function ConferenceList() {
  usePageTitle('Conferencias')
  const {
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
  } = useConferences()
  const filtersActive = Boolean(query || topic !== 'all' || technology)

  return (
    <>
      <PageIntro
        label="Explorador"
        title="Conferencias"
        description="Encuentra un informe por ponente, concepto o tecnología. Cada ficha incluye los temas principales y su fuente original."
      />
      <section className={'shell ' + styles.browser} aria-labelledby="results-title">
        <div className={styles.controls} role="search" aria-label="Buscar y filtrar conferencias">
          <div className={styles.fields}>
            <label>
              <span>Buscar en los informes</span>
              <span className={styles.search}>
                <Search size={18} aria-hidden="true" />
                <input
                  className="field"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Por ejemplo, orquestación o Claude"
                />
              </span>
            </label>
            <label>
              <span>Tecnología</span>
              <span className="select-field">
                <select
                  className="field"
                  value={technology}
                  onChange={(event) => setTechnology(event.target.value)}
                >
                  <option value="">Todas las tecnologías</option>
                  {technologies.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown size={19} aria-hidden="true" />
              </span>
            </label>
          </div>
          <div className={styles.filters} role="group" aria-label="Filtrar por temática">
            <button type="button" aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>
              Todas
            </button>
            {conferences.map((conference) => (
              <button
                type="button"
                key={conference.topic}
                data-topic={conference.topic}
                aria-pressed={topic === conference.topic}
                onClick={() => setTopic(conference.topic)}
              >
                <TopicIcon topic={conference.topic} size={16} />
                {topicLabels[conference.topic]}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.resultsHead}>
          <h2 id="results-title">Informes</h2>
          <p role="status">
            {results.length} de {conferences.length} conferencias
          </p>
          {filtersActive && (
            <button className={styles.reset} type="button" onClick={clearFilters}>
              Limpiar filtros
            </button>
          )}
        </div>
        {results.length ? (
          <div className={styles.results}>
            {results.map((conference) => (
              <ConferenceCard key={conference.slug} conference={conference} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <SearchX size={32} aria-hidden="true" />
            <h2>No encontramos conferencias</h2>
            <p>Prueba otra palabra o cambia alguno de los filtros.</p>
          </div>
        )}
      </section>
    </>
  )
}
