import { useEffect } from 'react'

export function useRevealOnScroll(routeKey: string) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll, .reveal-curtain, .reveal-line')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [routeKey])
}
