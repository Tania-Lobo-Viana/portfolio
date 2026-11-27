import { ArrowRight } from 'lucide-react'
import { CaseCover } from '../components/CaseCover'
import { ProjectMeta, ResourceLinks, Tags } from '../components/EntryLists'
import type { Project } from '../data/portfolio'
import { caseHref, projectAnchor } from '../navigation'

export function SelectedProjects({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="selected-projects" role="list">
      {projects.map((project) => {
        const study = project.caseStudy
        const hasCover = Boolean(project.image || study?.cover)
        return (
          <li key={project.id} data-reveal="project" className={hasCover ? 'selected-project selected-project-with-cover' : 'selected-project'}>
            <article aria-labelledby={projectAnchor(project.id)}>
              <div className="selected-project-copy">
                <ProjectMeta project={project} />
                <h3 tabIndex={-1} id={projectAnchor(project.id)}>{project.title}</h3>
                <p className="selected-description">{project.description}</p>
              </div>
              <div className={hasCover ? 'selected-visual' : 'selected-aside'}>
                <CaseCover project={project} />
                {!hasCover && <Tags items={project.tags} label="Tecnologias" />}
              </div>
              <div className="selected-actions">
                {study && (
                  <a className={hasCover ? 'button-fill' : 'text-link'} href={caseHref(project.id)}>
                    Ler estudo de caso <span className="sr-only">de {project.title}</span><ArrowRight size={17} aria-hidden="true" />
                  </a>
                )}
                <ResourceLinks links={project.links} />
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )
}
