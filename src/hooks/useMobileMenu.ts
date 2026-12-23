import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function useMobileMenu() {
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState<string | null>(null)

  const isOpen = openPath === pathname

  const toggle = useCallback(() => {
    setOpenPath((prev) => (prev === pathname ? null : pathname))
  }, [pathname])

  const close = useCallback(() => {
    setOpenPath(null)
  }, [])

  return { isOpen, toggle, close }
}
