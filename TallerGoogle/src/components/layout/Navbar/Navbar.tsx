import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../../../hooks/useTheme'
import styles from './Navbar.module.css'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/conferencias', label: 'Conferencias' },
  { to: '/multimedia', label: 'Evidencias' },
  { to: '/conclusiones', label: 'Conclusiones' },
  { to: '/referencias', label: 'Referencias' },
]

export function Navbar() {
  const { key } = useLocation()
  const { theme, toggleTheme } = useTheme()
  const themeLabel = theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro'
  const [openAt, setOpenAt] = useState<string | null>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  const open = openAt === key

  useEffect(() => {
    if (!open) return
    navigation.current?.querySelector('a')?.focus()

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpenAt(null)
      toggle.current?.focus()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={'shell ' + styles.inner}>
        <Link className={styles.brand} to="/" onClick={() => setOpenAt(null)}>
          <span className={styles.mark} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>
            Cuaderno <span className={styles.brandEvent}>DevFest</span>
          </span>
        </Link>
        <nav
          ref={navigation}
          id="primary-navigation"
          aria-label="Navegación principal"
          className={styles.nav}
          data-open={open}
        >
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpenAt(null)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.tools}>
          <button
            className={styles.theme}
            type="button"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <Sun size={20} aria-hidden="true" />
            ) : (
              <Moon size={20} aria-hidden="true" />
            )}
          </button>
          <button
            className={styles.toggle}
            type="button"
            ref={toggle}
            aria-label={open ? 'Cerrar navegación' : 'Abrir navegación'}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpenAt(open ? null : key)}
          >
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
