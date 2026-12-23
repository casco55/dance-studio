import { FiExternalLink } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { StudioSchematicMapProps } from '../interfaces/StudioSchematicMapProps'
import { MapPinButton } from './MapPinButton'

export function StudioSchematicMap({
  locations,
  activeLocationId,
  onSelectLocation,
  directionsLabel,
  mapAriaLabel,
  regionLeftLabel,
  regionRightLabel,
  riverLabel,
  selectPinPrefix,
  testId,
}: StudioSchematicMapProps) {
  const id = resolveTestId(testId, 'studio', 'schematic-map')
  const active = locations.find((item) => item.id === activeLocationId) ?? locations[0]

  return (
    <div
      id={id}
      data-testid={id}
      className="overflow-hidden rounded-xl border border-outline-variant bg-surface"
    >
      <div className="relative aspect-16/9 w-full overflow-hidden bg-surface-container">
        <svg
          viewBox="0 0 800 450"
          className="h-full w-full"
          role="img"
          aria-label={mapAriaLabel}
        >
          {/* Subtle architectural grid */}
          <defs>
            <pattern id="elan-map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.09"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="800" height="450" fill="url(#elan-map-grid)" className="text-on-surface" />

          {/* Stylized East River bend */}
          <path
            d="M 435 0 C 415 120, 445 210, 410 315 C 385 385, 365 420, 355 450 L 455 450 C 470 390, 490 310, 505 225 C 520 140, 505 60, 520 0 Z"
            fill="currentColor"
            fillOpacity="0.11"
            className="text-secondary"
          />

          {/* Connecting bridge arc between SoHo and Williamsburg */}
          <path
            d="M 304 207 Q 420 175 536 243"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-primary"
          />

          {/* Neighborhood labels */}
          <text
            x="170"
            y="108"
            className="fill-on-surface-variant font-mono text-mono-sm uppercase tracking-widest"
          >
            {regionLeftLabel}
          </text>
          <text
            x="555"
            y="125"
            className="fill-on-surface-variant font-mono text-mono-sm uppercase tracking-widest"
          >
            {regionRightLabel}
          </text>
          <text
            x="432"
            y="385"
            className="fill-secondary font-mono text-mono-sm uppercase tracking-widest"
          >
            {riverLabel}
          </text>
        </svg>

        {locations.map((loc) => (
          <MapPinButton
            key={loc.id}
            id={loc.id}
            name={loc.name}
            neighborhood={loc.neighborhood}
            x={loc.mapX}
            y={loc.mapY}
            active={loc.id === active.id}
            selectPrefix={selectPinPrefix}
            onSelect={() => onSelectLocation(loc.id)}
            testId={`map-pin-${loc.id}`}
          />
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-outline-variant p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-mono-sm uppercase text-primary">{active.neighborhood}</p>
          <p className="mt-1 font-display text-headline-sm font-medium text-on-surface">
            {active.name} — {active.address}
          </p>
          <p className="mt-1 text-body-sm text-on-surface-variant">{active.transit}</p>
        </div>
        <a
          id={`${id}-active-directions`}
          data-testid={`${id}-active-directions`}
          href={active.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-outline-variant px-4 py-2 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary"
        >
          <span>{directionsLabel}</span>
          <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
