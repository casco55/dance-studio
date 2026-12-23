import { scheduleContent } from '../content/schedule'
import { useScheduleFilters } from '../hooks/useScheduleFilters'
import { FilterPill } from '../components/FilterPill'
import { FormSelectField } from '../components/FormSelectField'
import { SectionFrame } from '../components/SectionFrame'
import { ScheduleDayGroup } from '../features/schedule/ScheduleDayGroup'
import { ClosingCta } from '../sections/ClosingCta'
import { PageHero } from '../sections/PageHero'

export function ScheduleView() {
  const {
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
  } = useScheduleFilters()

  const { hero, controls, days, styles, levels, studios, closingCta } = scheduleContent

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="weekly-schedule" tone="background">
        <div
          id="schedule-controls"
          data-testid="schedule-controls"
          className="rounded-xl border border-outline-variant bg-surface p-6"
        >
          <p className="font-mono text-mono-sm uppercase text-on-surface-variant">
            {controls.dayLabel}
          </p>
          <div
            role="group"
            aria-label={controls.dayLabel}
            className="mt-3 flex flex-wrap gap-2"
          >
            {days.map((day) => (
              <FilterPill
                key={day.id}
                label={day.label}
                active={selectedDay === day.id}
                onClick={() => setSelectedDay(day.id)}
                testId={day.testId}
              />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-outline-variant pt-6 md:grid-cols-3">
            <FormSelectField
              id="schedule-style-filter"
              testId="schedule-style-filter"
              label={controls.styleLabel}
              value={selectedStyle}
              options={styles}
              onChange={setSelectedStyle}
            />
            <FormSelectField
              id="schedule-level-filter"
              testId="schedule-level-filter"
              label={controls.levelLabel}
              value={selectedLevel}
              options={levels}
              onChange={setSelectedLevel}
            />
            <FormSelectField
              id="schedule-studio-filter"
              testId="schedule-studio-filter"
              label={controls.studioLabel}
              value={selectedStudio}
              options={studios}
              onChange={setSelectedStudio}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4">
            <p
              id="schedule-results-count"
              data-testid="schedule-results-count"
              className="font-mono text-mono-sm uppercase text-on-surface-variant"
            >
              {filteredSessions.length}{' '}
              {filteredSessions.length === 1
                ? controls.sessionsCountSingular
                : controls.sessionsCountPlural}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                id="schedule-reset-filters"
                data-testid="schedule-reset-filters"
                onClick={resetFilters}
                className="font-mono text-mono-sm uppercase text-primary hover:text-primary-hover cursor-pointer"
              >
                {controls.resetLabel}
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-10">
          {groupedByDay.length > 0 ? (
            groupedByDay.map((group) => (
              <ScheduleDayGroup
                key={group.day}
                day={group.day}
                dayFull={group.dayFull}
                sessions={group.sessions}
                reserveLabel={controls.reserveLabel}
                sessionWordSingular={controls.sessionWordSingular}
                sessionWordPlural={controls.sessionWordPlural}
                testId={`schedule-group-${group.day.toLowerCase()}`}
              />
            ))
          ) : (
            <div
              id="schedule-empty-state"
              data-testid="schedule-empty-state"
              className="rounded-xl border border-outline-variant bg-surface p-12 text-center"
            >
              <h2 className="font-display text-headline-md font-medium text-on-surface">
                {controls.emptyTitle}
              </h2>
              <p className="mt-2 text-body-md text-on-surface-variant">
                {controls.emptyDescription}
              </p>
              <button
                type="button"
                id="schedule-empty-reset"
                data-testid="schedule-empty-reset"
                onClick={resetFilters}
                className="elan-cta-stage mt-6 rounded-full bg-primary px-6 py-2.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover cursor-pointer"
              >
                {controls.resetLabel}
              </button>
            </div>
          )}
        </div>
      </SectionFrame>

      <ClosingCta {...closingCta} />
    </>
  )
}
