import { team } from '../../../data/team/team.data'
import styles from './TeamMembers.module.css'

export function TeamMembers() {
  return (
    <section aria-labelledby="team-title" className={styles.team}>
      <h3 id="team-title">Integrantes del equipo</h3>
      <ul>
        {team.map(({ name }) => (
          <li key={name}>
            <span aria-hidden="true">
              {name
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join('')}
            </span>
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}
