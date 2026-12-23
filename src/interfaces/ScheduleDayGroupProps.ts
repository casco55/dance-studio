import type { ScheduleSessionRowProps } from './ScheduleSessionRowProps'

export interface ScheduleDayGroupProps {
  day: string
  dayFull: string
  sessions: readonly Omit<ScheduleSessionRowProps, 'reserveLabel'>[]
  reserveLabel: string
  sessionWordSingular: string
  sessionWordPlural: string
  testId?: string
}
