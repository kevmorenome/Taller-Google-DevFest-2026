import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '../Navbar/Navbar'
import { Footer } from '../Footer/Footer'
import styles from './MainLayout.module.css'

export function MainLayout() {
  const { pathname, hash, key } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef<string | null>(null)

  useLayoutEffect(() => {
    const changed = previousPath.current !== pathname
    const firstRender = previousPath.current === null
    previousPath.current = pathname

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
        return
      }
    }

    if (changed) {
      window.scrollTo(0, 0)
      if (!firstRender) main.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])

  return (
    <div className={styles.layout}>
      <a className={styles.skip} href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main className={styles.main} id="contenido" ref={main} tabIndex={-1}>
        <div className="view-enter" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
