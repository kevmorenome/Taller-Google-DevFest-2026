import { Boxes } from 'lucide-react'
import { Link } from 'react-router-dom'
import { conferences } from '../../../data/conferences'
import { conferencePath } from '../../../utils/paths'
import { TopicIcon } from '../../conferences/TopicIcon'
import styles from './SessionMap.module.css'

const mapLabels = {
  agents: 'Agentes',
  cloud: 'Infraestructura',
  interfaces: 'Interfaces',
  evaluation: 'Evaluación',
}

export function SessionMap() {
  return (
    <figure className={styles.figure} aria-labelledby="map-title">
      <div className={styles.figureHead}>
        <h2 id="map-title">Mapa de las conferencias</h2>
        <span className={styles.mapCoordinates} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className={styles.map}>
        <div className={styles.connections} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.hub} aria-hidden="true">
          <Boxes strokeWidth={1.35} size={25} />
          <span>
            Sistema
            <br />
            de IA
          </span>
        </div>
        {conferences.map((conference) => (
          <Link
            to={conferencePath(conference.slug)}
            key={conference.slug}
            className={styles.node}
            data-topic={conference.topic}
            aria-label={'Abrir informe de ' + mapLabels[conference.topic]}
          >
            <TopicIcon topic={conference.topic} size={23} />
            <span>{mapLabels[conference.topic]}</span>
          </Link>
        ))}
      </div>
      <figcaption className={styles.caption}>Selecciona un tema para abrir su informe.</figcaption>
    </figure>
  )
}
