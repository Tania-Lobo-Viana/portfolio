import type { Project } from '../data/portfolio'
import { assetUrl } from './EntryLists'

export function CaseCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.image) {
    const { src, alt, width, height } = project.image
    return (
      <figure className="case-cover-image">
        <img src={assetUrl(src)} alt={alt} width={width} height={height}
          loading={priority ? 'eager' : 'lazy'} decoding="async" />
      </figure>
    )
  }
  const cover = project.caseStudy?.cover
  if (!cover) return null
  return (
    <div className="case-cover">
      <p className="eyebrow">{cover.label}</p>
      <ul role="list">
        {cover.topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
    </div>
  )
}
