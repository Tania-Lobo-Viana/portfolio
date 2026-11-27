import { useLayoutEffect } from 'react'

export const homeHref = './'

export function projectAnchor(id: string) {
  return 'projeto-' + id
}

export function caseHref(id: string) {
  return './estudo.html?projeto=' + encodeURIComponent(id)
}

export function useInitialFragment() {
  useLayoutEffect(() => {
    // O destino da âncora pode ainda não existir durante a navegação inicial.
    const fragment = window.location.hash.slice(1)
    if (!fragment) return
    const target = document.getElementById(fragment)
    target?.scrollIntoView({ behavior: 'instant' })
    if (fragment.startsWith('projeto-')) target?.focus({ preventScroll: true })
  }, [])
}
