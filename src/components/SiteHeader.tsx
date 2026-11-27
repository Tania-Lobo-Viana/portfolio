import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { contactLinks, fullName, portfolio } from '../data/portfolio'
import { useHeaderScroll } from '../hooks/useHeaderScroll'

const links = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos', visible: portfolio.projects.length > 0 },
  { id: 'experiencia', label: 'Trajetória', visible: portfolio.experience.length > 0 },
  { id: 'pesquisa', label: 'Pesquisa', visible: Boolean(portfolio.research.description || portfolio.research.publications.length) },
  { id: 'certificacoes', label: 'Cursos', visible: portfolio.certifications.length > 0 },
].filter(({ visible }) => visible !== false)

const sectionIds = contactLinks.length ? [...links.map(({ id }) => id), 'contato'] : links.map(({ id }) => id)

export function SiteHeader({ pagePrefix = '' }: { pagePrefix?: string }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrolled, activeId } = useHeaderScroll(sectionIds, Boolean(pagePrefix))

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    const onResize = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', onResize)
    return () => desktop.removeEventListener('change', onResize)
  }, [])

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" data-scrolled={scrolled} onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}>
        <div className="shell header-inner">
          <a className="brand" href={pagePrefix + '#inicio'}>
            <span className="monogram" aria-hidden="true">{portfolio.initials}</span>
            <span>{fullName}</span>
          </a>
          <button className="menu-toggle" type="button" ref={toggle} aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
          <nav className="site-nav" id="site-nav" data-open={open} aria-label="Navegação principal">
            {links.map(({ id, label }) => (
              <a key={id} href={pagePrefix + '#' + id} aria-current={activeId === id ? 'location' : undefined}
                onClick={() => setOpen(false)}>{label}</a>
            ))}
            {contactLinks.length > 0 && (
              <a className="nav-contact" href={pagePrefix + '#contato'} aria-current={activeId === 'contato' ? 'location' : undefined}
                onClick={() => setOpen(false)}>
                Contato <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </nav>
        </div>
      </header>
    </>
  )
}
