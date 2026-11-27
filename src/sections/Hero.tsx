import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react'
import { LazyMotion, domAnimation, m, MotionConfig, useReducedMotion } from 'motion/react'
import type { Transition } from 'motion/react'
import { portfolio } from '../data/portfolio'
import art from '../assets/forma-editorial.webp'
import smallArt from '../assets/forma-editorial-640.webp'

const entrance: Transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] }

function HeroComposition() {
  const animateEntrance = !useReducedMotion() && !window.location.hash
  function reveal(delay: number, y = 8, opacity = 0.82) {
    return {
      initial: animateEntrance ? { opacity, y } : false as const,
      animate: { opacity: 1, y: 0 },
      transition: animateEntrance ? { ...entrance, delay } : { duration: 0 },
    }
  }

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <m.p className="eyebrow hero-label" {...reveal(0, 5)}><span aria-hidden="true" /> {portfolio.hero.label}</m.p>
          <m.h1 id="hero-title" {...reveal(0.05, 10)}>{portfolio.name.first} <em>{portfolio.name.last}</em></m.h1>
          <m.p className="hero-description" {...reveal(0.11)}>{portfolio.hero.description}</m.p>
          <m.div className="hero-actions" {...reveal(0.16, 6, 0.9)}>
            {portfolio.projects.length > 0 && (
              <a className="button-fill" href="#projetos">Explorar projetos <ArrowDown size={17} aria-hidden="true" /></a>
            )}
            <a className="text-link" href="#sobre">Sobre mim <ArrowUpRight size={17} aria-hidden="true" /></a>
          </m.div>
        </div>
            <m.figure className="hero-art" {...reveal(0.075, 8, 0.91)}>
              <img src={art} srcSet={smallArt + ' 640w, ' + art + ' 1120w'}
                sizes="(max-width: 660px) 92vw, (max-width: 1280px) 42vw, 486px"
                alt="" width="1120" height="1400" fetchPriority="high" />
            </m.figure>
      </div>
      <div className="hero-index">
        <ul role="list" aria-label="Áreas em destaque">
          {portfolio.hero.themes.map((theme) => <li key={theme}>{theme}</li>)}
        </ul>
        <Asterisk size={21} strokeWidth={1.4} aria-hidden="true" />
      </div>
    </section>
  )
}

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <HeroComposition />
      </LazyMotion>
    </MotionConfig>
  )
}
