import { useCallback, useMemo, useState } from 'react'
import { instructorsContent } from '../content/instructors'

export function useInstructorFilter() {
  const [activeDiscipline, setActiveDiscipline] = useState<string>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filteredFaculty = useMemo(() => {
    if (activeDiscipline === 'all') {
      return instructorsContent.faculty
    }
    return instructorsContent.faculty.filter((member) => member.discipline === activeDiscipline)
  }, [activeDiscipline])

  const toggleCredits = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }, [])

  return {
    activeDiscipline,
    setActiveDiscipline,
    filteredFaculty,
    expandedId,
    toggleCredits,
  }
}
