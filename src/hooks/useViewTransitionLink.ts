import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import type { NavigationState } from '../interfaces/NavigationState'

export function useViewTransitionLink() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    event: MouseEvent<HTMLAnchorElement>,
    to: string,
    state?: NavigationState,
    onClick?: () => void,
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (to === pathname && !state)
    ) {
      onClick?.()
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion) {
      onClick?.()
      return
    }

    event.preventDefault()
    document.startViewTransition(() => {
      flushSync(() => {
        onClick?.()
        navigate(to, { state })
      })
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
  }
}
