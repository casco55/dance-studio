import { useEffect, useRef, useState } from 'react'

export function useCountUp(target: number, durationMs = 950) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [value, setValue] = useState(prefersReduced ? target : 0)
  const elementRef = useRef<HTMLDivElement | null>(null)
  const hasAnimatedRef = useRef(prefersReduced)

  useEffect(() => {
    if (hasAnimatedRef.current) {
      return
    }
    const node = elementRef.current
    if (!node || !('IntersectionObserver' in window)) {
      return
    }

    let rafId = 0
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || hasAnimatedRef.current) {
          return
        }
        hasAnimatedRef.current = true
        observer.disconnect()

        const start = performance.now()
        const step = (now: number) => {
          const elapsed = now - start
          const progress = Math.min(1, elapsed / durationMs)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(Math.round(target * eased))
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step)
          }
        }
        rafId = window.requestAnimationFrame(step)
      },
      { threshold: 0.25 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [durationMs, target])

  return { ref: elementRef, value }
}
