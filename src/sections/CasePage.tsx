import { ArrowLeft } from 'lucide-react'
import type { CaseMedia, Project } from '../data/portfolio'
import { CaseCover } from '../components/CaseCover'
import { assetUrl, ProjectMeta, ResourceLinks, Tags } from '../components/EntryLists'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { homeHref, projectAnchor, useInitialFragment } from '../navigation'

function CaseGallery({ media }: { media?: readonly CaseMedia[] }) {
  if (!media?.length) return null
  return (
    <div className="case-gallery">
      {media.map(({ src, alt, width, height, caption, size }) => (
        <figure key={src} className={size === 'half' ? 'case-gallery-half' : undefined}>
          <img src={assetUrl(src)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function BackToProjects({ project }: { project?: Project }) {
  return (
    <a className="text-link case-back" href={homeHref + '#' + (project ? projectAnchor(project.id) : 'projetos')}>
      <ArrowLeft size={17} aria-hidden="true" /> Voltar aos projetos
    </a>
  )
}

function CaseContent({ project }: { project: Project }) {
  const study = project.caseStudy
  if (!study) return null

  const sections = study.sections.filter(({ paragraphs, items, media }) => paragraphs?.length || items?.length || media?.length)
  const showGallery = Boolean(study.gallery?.length)
  const showLinks = Boolean(project.links?.length)
  const contents = [
    ...sections.map(({ id, title }) => ({ id, title })),
    ...(showGallery ? [{ id: 'galeria', title: 'Galeria' }] : []),
    ...(showLinks ? [{ id: 'referencias', title: 'Links e referências' }] : []),
  ]

  return (
    <article aria-labelledby="estudo-titulo">
      <header className="shell case-intro">
        <BackToProjects project={project} />
        <div className={project.image || study.cover ? 'case-intro-grid' : undefined}
          data-case-enter={window.location.hash ? undefined : ''}>
          <div className="case-heading">
            <ProjectMeta project={project} />
            <h1 id="estudo-titulo">{project.title}</h1>
            <p className="case-lead">{study.lead}</p>
          </div>
          <CaseCover project={project} priority />
        </div>
        {(study.context || study.stage || project.tags?.length) && (
          <dl className="case-facts">
            {study.context && <div><dt>Contexto</dt><dd>{study.context}</dd></div>}
            {study.stage && <div><dt>Estágio atual</dt><dd>{study.stage}</dd></div>}
            {!!project.tags?.length && <div><dt>Tecnologias</dt><dd><Tags items={project.tags} label="Tecnologias" /></dd></div>}
          </dl>
        )}
      </header>

      {contents.length > 0 && (
        <div className="shell case-body">
          <nav className="case-contents" aria-labelledby="case-contents-title">
            <h2 id="case-contents-title" className="eyebrow">Neste estudo</h2>
            <ul role="list">
              {contents.map(({ id, title }) => <li key={id}><a href={'#' + id}>{title}</a></li>)}
            </ul>
          </nav>
          <div className="case-prose">
            {sections.map(({ id, title, paragraphs, items, media }) => (
              <section key={id} id={id} tabIndex={-1} aria-labelledby={id + '-titulo'}>
                <h2 id={id + '-titulo'}>{title}</h2>
                {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {!!items?.length && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
                <CaseGallery media={media} />
              </section>
            ))}
            {showGallery && (
              <section id="galeria" tabIndex={-1} aria-labelledby="galeria-titulo">
                <h2 id="galeria-titulo">Galeria</h2>
                <CaseGallery media={study.gallery} />
              </section>
            )}
            {showLinks && (
              <section id="referencias" tabIndex={-1} aria-labelledby="referencias-titulo">
                <h2 id="referencias-titulo">Links e referências</h2>
                <ResourceLinks links={project.links} />
              </section>
            )}
          </div>
        </div>
      )}

      <div className="shell case-end"><BackToProjects project={project} /></div>
    </article>
  )
}

export function CasePage({ project }: { project?: Project }) {
  useInitialFragment()
  return (
    <div id="inicio" tabIndex={-1}>
      <SiteHeader pagePrefix={homeHref} />
      <main id="conteudo" tabIndex={-1}>
        {project ? <CaseContent project={project} /> : (
          <div className="shell case-intro case-unavailable">
            <BackToProjects />
            <h1>Estudo de caso indisponível</h1>
            <p className="case-lead">Consulte a seleção de projetos para abrir um dos estudos disponíveis.</p>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
