import { ArrowUp } from 'lucide-react'
import { fullName } from '../data/portfolio'

export function SiteFooter() {
  return (
    <footer className="closing">
      <div className="shell footer">
        <p>© {new Date().getFullYear()} {fullName}</p>
        <a className="text-link" href="#inicio">Voltar ao topo <ArrowUp size={17} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
