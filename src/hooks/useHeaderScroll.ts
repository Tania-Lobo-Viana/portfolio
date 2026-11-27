import { useEffect, useState } from 'react'

export function useHeaderScroll(sectionIds: readonly string[], isStudy: boolean) {
  const [state, setState] = useState({ scrolled: false, activeId: isStudy ? 'projetos' : undefined as string | undefined })

  useEffect(() => {
    const sections = isStudy ? [] : sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null)
      .reverse()
    let frame = 0

    function update() {
      frame = 0
      const scrolled = window.scrollY > 24
      const readingLine = Math.max(104, window.innerHeight * 0.29)
      const atEnd = scrolled && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const activeId = isStudy ? 'projetos' : sections.find((section) =>
        section.getBoundingClientRect().top <= (atEnd ? window.innerHeight : readingLine),
      )?.id
      setState((current) => current.scrolled === scrolled && current.activeId === activeId ? current : { scrolled, activeId })
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('pageshow', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('pageshow', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [sectionIds, isStudy])

  return state
}
