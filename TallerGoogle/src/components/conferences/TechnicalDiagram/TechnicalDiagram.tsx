import { useId, useState } from 'react'
import { Workflow } from 'lucide-react'
import type { ReportDiagram } from '../../../models/conferences/TechnicalReport.model'
import styles from './TechnicalDiagram.module.css'

export function TechnicalDiagram({ diagram }: { diagram: ReportDiagram }) {
  const [active, setActive] = useState(0)
  const titleId = useId()
  const detailId = useId()
  const step = diagram.steps[active]

  return (
    <figure className={styles.figure} aria-labelledby={titleId}>
      <figcaption>
        <h3 id={titleId}>
          <Workflow size={19} aria-hidden="true" /> {diagram.title}
        </h3>
        <p>{diagram.description}</p>
      </figcaption>
      <ol className={styles.steps}>
        {diagram.steps.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              aria-pressed={index === active}
              aria-controls={detailId}
              onClick={() => setActive(index)}
            >
              <span className={styles.marker} aria-hidden="true">
                {index + 1}
              </span>
              <span>{item.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className={styles.detail} id={detailId} aria-live="polite">
        <p className={styles.label}>{step.label}</p>
        <p>{step.description}</p>
      </div>
    </figure>
  )
}
