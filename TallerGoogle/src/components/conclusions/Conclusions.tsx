import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { conferences } from '../../data/conferences'
import { learningOutcomes, synthesisIntro, synthesisSections } from '../../data/conclusions.data'
import { usePageTitle } from '../../hooks/usePageTitle'
import { conferencePath } from '../../utils/paths'
import { TopicIcon } from '../conferences/TopicIcon'
import { PageIntro } from '../shared/PageIntro/PageIntro'
import styles from './Conclusions.module.css'

export function Conclusions() {
  usePageTitle('Conclusiones')

  return (
    <>
      <PageIntro label="Síntesis académica" title="Conclusiones" description={synthesisIntro} />
      <div className={'shell ' + styles.layout}>
        <div className={styles.connections}>
          {synthesisSections.map(({ topic, title, body }) => {
            const conference = conferences.find((item) => item.topic === topic)
            return (
              <section key={topic} className={styles.section} data-topic={topic}>
                <div className={styles.symbol}>
                  <TopicIcon topic={topic} size={24} />
                </div>
                <div>
                  <h2>{title}</h2>
                  <p>{body}</p>
                  {conference && (
                    <Link to={conferencePath(conference.slug)} className="text-link">
                      <BookOpen size={16} aria-hidden="true" /> {conference.shortTitle}
                    </Link>
                  )}
                </div>
              </section>
            )
          })}
        </div>
        <section className={styles.outcomes} aria-labelledby="outcomes-title">
          <h2 id="outcomes-title">Aprendizajes para nuestra formación</h2>
          <p>
            La práctica de ingeniería consiste en justificar decisiones y revisar sus consecuencias
            con datos.
          </p>
          <dl>
            {learningOutcomes.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  )
}
