import { resolveTestId } from '../helpers/resolveTestId'
import type { StudioRoomTabProps } from '../interfaces/StudioRoomTabProps'

export function StudioRoomTab({
  name,
  location,
  dimensions,
  active,
  onSelect,
  testId,
}: StudioRoomTabProps) {
  const id = resolveTestId(testId, 'room-tab', name)

  return (
    <button
      type="button"
      id={id}
      data-testid={id}
      aria-pressed={active}
      onClick={onSelect}
      className={`w-full rounded-xl border p-5 text-left transition-all duration-200 cursor-pointer ${
        active
          ? 'border-primary bg-surface shadow-sm'
          : 'border-outline-variant bg-surface/50 hover:border-secondary hover:bg-surface'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-mono-sm uppercase text-secondary">{location}</span>
        <span
          className={`h-2 w-2 rounded-full transition-colors ${
            active ? 'bg-primary' : 'bg-outline'
          }`}
          aria-hidden="true"
        />
      </div>
      <p className="mt-1.5 font-display text-headline-sm font-medium text-on-surface">{name}</p>
      <p className="mt-1 text-body-sm text-on-surface-variant">{dimensions}</p>
    </button>
  )
}
