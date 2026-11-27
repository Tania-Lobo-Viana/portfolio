import type { ReactNode } from 'react'

interface Props {
  id: string
  label: string
  title: string
  children: ReactNode
  className?: string
}

export function EditorialSection({ id, label, title, className, children }: Props) {
  return (
    <section className={['editorial-section', className].filter(Boolean).join(' ')}
      id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
      <div className="shell section-grid">
        <header>
          <p className="eyebrow section-label">{label}</p>
          <h2 id={id + '-title'}>{title}</h2>
        </header>
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}
