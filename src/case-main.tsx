import './styles/site'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { fullName, portfolio } from './data/portfolio'
import { CasePage } from './sections/CasePage'

const id = new URLSearchParams(window.location.search).get('projeto')
const project = portfolio.projects.find((item) => item.id === id && item.caseStudy)

if (project) {
  document.title = project.title + ' — ' + fullName
  document.querySelector('meta[name="description"]')?.setAttribute('content', project.description)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><CasePage project={project} /></StrictMode>,
)
