import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={'shell ' + styles.inner}>
        <div>
          <Link to="/" className={styles.brand}>
            Cuaderno DevFest
          </Link>
          <p>Proyecto académico independiente · Bogotá 2026</p>
        </div>
        <nav aria-label="Navegación del pie de página">
          <Link to="/conferencias">Informes</Link>
          <Link to="/multimedia">Evidencias</Link>
          <Link to="/referencias">Referencias</Link>
        </nav>
      </div>
    </footer>
  )
}
