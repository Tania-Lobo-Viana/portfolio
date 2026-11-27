import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { Course, PortfolioLink, Project, Publication, RecordEntry } from '../data/portfolio'

export function assetUrl(path: string) {
  if (/^(https?:\/\/|data:|blob:)/i.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\.\/|^\//, '')
}

export function ResourceLinks({ links }: { links?: readonly PortfolioLink[] }) {
  if (!links?.length) return null
  return (
    <ul className="resource-links" role="list">
      {links.map(({ label, url }) => (
        <li key={url}>
          <a href={/^(https?:|mailto:|tel:|#)/i.test(url) ? url : assetUrl(url)}>
            {label} {url.startsWith('#') ? <ArrowDown size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Tags({ items, label }: { items?: readonly string[]; label: string }) {
  if (!items?.length) return null
  return (
    <ul className="tags" role="list" aria-label={label}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function ProjectMeta({ project }: { project: Project }) {
  const { area, year, status } = project
  if (!area && !year && !status) return null
  return (
    <div className="project-meta">
      {(area || year) && <p className="entry-meta">{[area, year].filter(Boolean).join(' · ')}</p>}
      {status && <span className="project-status" data-status={status}>{status}</span>}
    </div>
  )
}

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="project-list" role="list">
      {projects.map((project) => (
        <li key={project.id} data-reveal="project">
          <article className={project.image ? 'project project-with-image' : 'project'}>
            {project.image && (
              <figure className="project-image">
                <img src={assetUrl(project.image.src)} alt={project.image.alt}
                  width={project.image.width} height={project.image.height} loading="lazy" decoding="async" />
              </figure>
            )}
            <div>
              <ProjectMeta project={project} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Tags items={project.tags} label="Tecnologias e temas" />
              <ResourceLinks links={project.links} />
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}

export function RecordList({ records, timeline = false, titleLevel: Title = 'h3' }: {
  records: readonly RecordEntry[]
  timeline?: boolean
  titleLevel?: 'h3' | 'h4'
}) {
  return (
    <ol className={timeline ? 'record-list timeline' : 'record-list'} role="list">
      {records.map((entry) => (
        <li key={entry.id} data-reveal={timeline ? 'timeline' : undefined}>
          {entry.period && <p className="entry-meta">{entry.period}</p>}
          <div>
            <Title>{entry.title}</Title>
            {(entry.organization || entry.type) && <p className="entry-meta">{[entry.organization, entry.type].filter(Boolean).join(' · ')}</p>}
            {entry.byline && <p className="entry-byline">{entry.byline}</p>}
            {entry.description && <p>{entry.description}</p>}
            <Tags items={entry.tags} label="Competências relacionadas" />
            <ResourceLinks links={entry.links} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export function PublicationList({ publications }: { publications: readonly Publication[] }) {
  return (
    <RecordList records={publications.map((publication) => ({
      id: publication.id,
      title: publication.title,
      period: publication.year?.toString(),
      organization: publication.event,
      type: publication.type,
      byline: publication.authors?.join(', '),
      description: publication.abstract,
      links: [
        ...(publication.doi ? [{ label: 'Consultar DOI', url: 'https://doi.org/' + publication.doi }] : []),
        ...(publication.url ? [{ label: 'Acessar trabalho', url: publication.url }] : []),
      ],
    }))} />
  )
}

export function CourseList({ courses }: { courses: readonly Course[] }) {
  const categories = new Map<string, RecordEntry[]>()
  for (const course of courses) {
    const category = course.category ?? 'Formação complementar'
    const entries = categories.get(category) ?? []
    entries.push({
      id: course.id,
      title: course.name,
      organization: course.institution,
      period: course.completionDate,
      type: course.workloadHours == null ? undefined : `${course.workloadHours} h`,
      tags: course.skills,
      links: course.certificate ? [{ label: 'Ver certificado', url: course.certificate }] : [],
    })
    categories.set(category, entries)
  }

  return (
    <div className="catalogue">
      {Array.from(categories, ([category, entries]) => (
        <div key={category} className="catalogue-group">
          <h3>{category}</h3>
          <RecordList records={entries} titleLevel="h4" />
        </div>
      ))}
    </div>
  )
}
