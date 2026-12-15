import { FileText } from 'lucide-react'
import type { Reference } from '../../../models/references/Reference.model'
import { referenceHref } from '../../../utils/paths'
import styles from './ReferenceList.module.css'

const kindLabels: Record<Reference['kind'], string> = {
  primary: 'Fuente original',
  related: 'Material asociado',
  documentation: 'Lectura técnica',
}

export function ReferenceList({ references }: { references: Reference[] }) {
  return (
    <ul className={styles.list}>
      {references.map(({ title, publisher, kind, url, note }) => (
        <li key={title} className={styles.item}>
          <FileText className={styles.icon} size={21} aria-hidden="true" />
          <div>
            <p className={styles.kind}>{kindLabels[kind]}</p>
            <h3>
              {url ? (
                <a href={referenceHref(url)} target="_blank" rel="noreferrer">
                  {title}
                  <span className="sr-only">, abre en otra pestaña</span>
                </a>
              ) : (
                title
              )}
            </h3>
            <p className={styles.publisher}>{publisher}</p>
            {note && <p className={styles.note}>{note}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
