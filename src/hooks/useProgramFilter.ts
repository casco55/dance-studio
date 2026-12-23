import { useMemo, useState } from 'react'
import { programsContent } from '../content/programs'

export function useProgramFilter() {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredPrograms = useMemo(() => {
    if (activeCategory === 'all') {
      return programsContent.programs
    }
    return programsContent.programs.filter((program) => program.category === activeCategory)
  }, [activeCategory])

  return { activeCategory, setActiveCategory, filteredPrograms }
}
