import { resolveTestId } from '../helpers/resolveTestId'
import type { MapPinButtonProps } from '../interfaces/MapPinButtonProps'

export function MapPinButton({
  name,
  neighborhood,
  x,
  y,
  active,
  selectPrefix,
  onSelect,
  testId,
}: MapPinButtonProps) {
  const id = resolveTestId(testId, 'map-pin', name)

  return (
    <button
      type="button"
      id={id}
      data-testid={id}
      aria-pressed={active}
      aria-label={`${selectPrefix} ${name} (${neighborhood})`}
      onClick={onSelect}
      style={{ left: `${x}%`, top: `${y}%` }}
      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full border px-3.5 py-2 text-left transition-all duration-300 cursor-pointer ${
        active
          ? 'z-20 scale-105 border-primary bg-primary text-on-primary shadow-lg'
          : 'z-10 border-outline bg-surface/95 text-on-surface hover:border-secondary hover:scale-105'
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          active ? 'bg-on-primary' : 'bg-primary'
        }`}
        aria-hidden="true"
      />
      <span className="font-mono text-mono-sm uppercase whitespace-nowrap">{name}</span>
    </button>
  )
}
