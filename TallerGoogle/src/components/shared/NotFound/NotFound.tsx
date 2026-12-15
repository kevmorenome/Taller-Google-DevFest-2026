import { Link } from 'react-router-dom'
import { Map } from 'lucide-react'
import { usePageTitle } from '../../../hooks/usePageTitle'
import { PageIntro } from '../PageIntro/PageIntro'

export function NotFound({ report = false }: { report?: boolean }) {
  const title = report ? 'Informe no encontrado' : 'Página no encontrada'
  usePageTitle(title)
  return (
    <>
      <PageIntro
        label="Error 404"
        title={title}
        description="Puedes volver al cuaderno y seguir explorando desde el listado de conferencias."
      />
      <div className="shell" style={{ paddingBottom: '4rem' }}>
        <Link to="/conferencias" className="button button--primary">
          <Map size={18} aria-hidden="true" /> Ver conferencias
        </Link>
      </div>
    </>
  )
}
