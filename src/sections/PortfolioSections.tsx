import { EditorialSection } from '../components/EditorialSection'
import { CourseList, ProjectList, PublicationList, RecordList, ResourceLinks } from '../components/EntryLists'
import { contactLinks, portfolio } from '../data/portfolio'
import { SelectedProjects } from './SelectedProjects'

export function About() {
  return (
    <EditorialSection id="sobre" label="Perfil" title="Sobre mim" className="about">
      <p className="statement">{portfolio.about.statement}</p>
      {portfolio.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </EditorialSection>
  )
}

export function Work() {
  const { projects, laboratory, infrastructure } = portfolio
  const showLab = Boolean(laboratory.description || laboratory.experiments.length)
  const showInfrastructure = Boolean(infrastructure.description || infrastructure.cases.length)
  return (
    <>
      {projects.length > 0 && (
        <EditorialSection id="projetos" label="Portfólio" title="Projetos selecionados" className="selected-work">
          <SelectedProjects projects={projects} />
          <ResourceLinks links={[
            ...(showLab ? [{ label: 'Laboratório', url: '#laboratorio' }] : []),
            ...(showInfrastructure ? [{ label: 'Infraestrutura e suporte', url: '#infraestrutura' }] : []),
          ]} />
        </EditorialSection>
      )}
      {showLab && (
        <EditorialSection id="laboratorio" label="Experimentação" title="Laboratório" className="laboratory">
          {laboratory.description && <p>{laboratory.description}</p>}
          {laboratory.experiments.length > 0 && <ProjectList projects={laboratory.experiments} />}
        </EditorialSection>
      )}
      {showInfrastructure && (
        <EditorialSection id="infraestrutura" label="Estudos de caso" title="Infraestrutura e suporte tecnológico">
          {infrastructure.description && <p>{infrastructure.description}</p>}
          {infrastructure.cases.length > 0 && <ProjectList projects={infrastructure.cases} />}
        </EditorialSection>
      )}
    </>
  )
}

const records = [
  { id: 'experiencia', label: 'Trajetória', title: 'Experiência profissional', entries: portfolio.experience },
  { id: 'formacao', label: 'Estudos', title: 'Formação acadêmica', entries: portfolio.education },
]

export function Background() {
  const { research, academicActivities, certifications } = portfolio
  return (
    <>
      {records.filter(({ entries }) => entries.length > 0).map(({ id, label, title, entries }) => (
        <EditorialSection id={id} label={label} title={title} key={id}>
          <RecordList records={entries} timeline />
        </EditorialSection>
      ))}
      {(research.description || research.publications.length > 0) && (
        <EditorialSection id="pesquisa" label="Produção acadêmica"
          title={research.publications.length ? 'Pesquisa e publicações' : 'Pesquisa'}>
          {research.description && <p>{research.description}</p>}
          {research.publications.length > 0 && <PublicationList publications={research.publications} />}
          {academicActivities.length > 0 && <ResourceLinks links={[{ label: 'Ver projetos e atividades acadêmicas', url: '#atividades-academicas' }]} />}
        </EditorialSection>
      )}
      {academicActivities.length > 0 && (
        <EditorialSection id="atividades-academicas" label="Projetos e eventos" title="Atuação acadêmica">
          <div className="catalogue">
            {academicActivities.map(({ id, title, entries }) => (
              <div className="catalogue-group" key={id}>
                <h3>{title}</h3>
                <RecordList records={entries} titleLevel="h4" />
              </div>
            ))}
          </div>
        </EditorialSection>
      )}
      {certifications.length > 0 && (
        <EditorialSection id="certificacoes" label="Aprendizado contínuo" title="Cursos e certificações">
          <CourseList courses={certifications} />
        </EditorialSection>
      )}
    </>
  )
}

export function Skills() {
  if (!portfolio.skills.length) return null
  return (
    <EditorialSection id="competencias" label="Áreas de atuação" title="Competências">
      <ul className="skills-list" role="list">
        {portfolio.skills.map(({ title, topics }) => (
          <li key={title}>
            <h3>{title}</h3>
            <ul role="list">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
          </li>
        ))}
      </ul>
    </EditorialSection>
  )
}

export function Contact() {
  if (!contactLinks.length) return null
  return (
    <div className="closing">
      <EditorialSection id="contato" label="Conexões" title="Contato">
        <ResourceLinks links={contactLinks} />
      </EditorialSection>
    </div>
  )
}
