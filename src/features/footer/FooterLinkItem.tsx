import { resolveTestId } from '../../helpers/resolveTestId'
import type { FooterLinkItemProps } from '../../interfaces/FooterLinkItemProps'
import { TransitionLink } from '../../components/TransitionLink'

export function FooterLinkItem({
  label,
  to,
  external = false,
  testId,
}: FooterLinkItemProps) {
  const id = resolveTestId(testId, 'footer-link', label)

  if (external) {
    return (
      <li>
        <a
          id={id}
          data-testid={id}
          href={to}
          className="text-body-sm text-on-surface-variant transition-colors hover:text-primary"
        >
          {label}
        </a>
      </li>
    )
  }

  return (
    <li>
      <TransitionLink
        to={to}
        id={id}
        testId={id}
        className="text-body-sm text-on-surface-variant transition-colors hover:text-primary"
      >
        {label}
      </TransitionLink>
    </li>
  )
}
