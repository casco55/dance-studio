import { useCallback, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { scheduleContent } from '../content/schedule'
import type { NavigationState } from '../interfaces/NavigationState'

export function useScheduleFilters() {
  const location = useLocation()
  const navState = (location.state as NavigationState | null) ?? null
  const initialStyle =
    navState?.preferredStyle &&
    (scheduleContent.styles as readonly string[]).includes(navState.preferredStyle)
      ? navState.preferredStyle
      : 'All Styles'

  const [selectedDay, setSelectedDay] = useState<string>('All')
  const [selectedStyle, setSelectedStyle] = useState<string>(initialStyle)
  const [selectedLevel, setSelectedLevel] = useState<string>('All Levels')
  const [selectedStudio, setSelectedStudio] = useState<string>('All Studios')

  const filteredSessions = useMemo(() => {
    return scheduleContent.sessions.filter((session) => {
      if (selectedDay !== 'All' && session.day !== selectedDay) return false
      if (selectedStyle !== 'All Styles' && session.style !== selectedStyle) return false
      if (selectedLevel !== 'All Levels' && session.level !== selectedLevel) return false
      if (selectedStudio !== 'All Studios' && session.studio !== selectedStudio) return false
      return true
    })
  }, [selectedDay, selectedLevel, selectedStudio, selectedStyle])

  const groupedByDay = useMemo(() => {
    const order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return order
      .map((day) => {
        const items = filteredSessions.filter((session) => session.day === day)
        return {
          day,
          dayFull: items[0]?.dayFull ?? day,
          sessions: items,
        }
      })
      .filter((group) => group.sessions.length > 0)
  }, [filteredSessions])

  const hasActiveFilters =
    selectedDay !== 'All' ||
    selectedStyle !== 'All Styles' ||
    selectedLevel !== 'All Levels' ||
    selectedStudio !== 'All Studios'

  const resetFilters = useCallback(() => {
    setSelectedDay('All')
    setSelectedStyle('All Styles')
    setSelectedLevel('All Levels')
    setSelectedStudio('All Studios')
  }, [])

  return {
    selectedDay,
    setSelectedDay,
    selectedStyle,
    setSelectedStyle,
    selectedLevel,
    setSelectedLevel,
    selectedStudio,
    setSelectedStudio,
    filteredSessions,
    groupedByDay,
    hasActiveFilters,
    resetFilters,
  }
}
