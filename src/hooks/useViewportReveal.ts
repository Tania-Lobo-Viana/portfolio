import { useEffect } from 'react'

export function useViewportReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!target.matches(':focus-within')) target.setAttribute('data-revealed', '')
      }
    }, { rootMargin: '0px 0px -24px 0px' })

    function settleOnFocus(event: FocusEvent) {
      if (!(event.target instanceof Element)) return
      const item = event.target.closest('[data-reveal]')
      if (!item) return
      observer.unobserve(item)
      item.removeAttribute('data-revealed')
    }

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    document.addEventListener('focusin', settleOnFocus)
    return () => {
      document.removeEventListener('focusin', settleOnFocus)
      observer.disconnect()
    }
  }, [])
}
