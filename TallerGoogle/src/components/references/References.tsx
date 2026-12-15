import { conferences } from '../../data/conferences'
import { topicLabels } from '../../data/conferences/topics.data'
import { eventReference } from '../../data/event.data'
import { usePageTitle } from '../../hooks/usePageTitle'
import { PageIntro } from '../shared/PageIntro/PageIntro'
import { ReferenceList } from '../shared/ReferenceList/ReferenceList'
import styles from './References.module.css'

export function References() {
  usePageTitle('Referencias')

  return (
    <>
      <PageIntro
        label="Bibliografía"
        title="Fuentes y referencias"
        description="Las fuentes originales sustentan los informes. Las lecturas técnicas amplían los conceptos y los materiales asociados permiten consultar ejemplos o detalles de la charla."
      />
      <div className={'shell ' + styles.content}>
        <div className={styles.groups}>
          {conferences.map(({ slug, topic, shortTitle, source, readings }) => (
            <section
              className={styles.group}
              key={slug}
              data-topic={topic}
              aria-labelledby={'reference-' + slug}
            >
              <p className="eyebrow">{topicLabels[topic]}</p>
              <h2 id={'reference-' + slug}>{shortTitle}</h2>
              <ReferenceList references={[source, ...readings]} />
            </section>
          ))}
        </div>
        <section className={styles.event} aria-labelledby="event-reference-title">
          <h2 id="event-reference-title">Contexto del evento</h2>
          <ReferenceList references={[eventReference]} />
        </section>
      </div>
    </>
  )
}
