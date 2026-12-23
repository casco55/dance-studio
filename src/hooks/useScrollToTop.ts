import { useEffect } from 'react'

export function useScrollToTop(pathname: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
}
