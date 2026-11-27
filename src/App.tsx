import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { useInitialFragment } from './navigation'
import { useViewportReveal } from './hooks/useViewportReveal'
import { Hero } from './sections/Hero'
import { About, Background, Contact, Skills, Work } from './sections/PortfolioSections'

export function App() {
  useInitialFragment()
  useViewportReveal()

  return (
    <div id="inicio" tabIndex={-1}>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <About />
        <Work />
        <Background />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
