import { useEffect } from 'react'
import site from '../content/site.json'

const routeTitles: Record<string, string> = site.routes

export function useDocumentMeta(pathname: string) {
  useEffect(() => {
    document.title = routeTitles[pathname] ?? site.title
  }, [pathname])
}
