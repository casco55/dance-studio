import { resolveTestId } from '../../helpers/resolveTestId'
import type { HeaderNavLinkProps } from '../../interfaces/HeaderNavLinkProps'
import { TransitionLink } from '../../components/TransitionLink'

export function HeaderNavLink({
  label,
  to,
  active,
  mobile = false,
  onClick,
  testId,
}: HeaderNavLinkProps) {
  const baseId = resolveTestId(testId, 'nav', label)
  const id = mobile ? `${baseId}-mobile` : baseId

  if (mobile) {
    return (
      <TransitionLink
        to={to}
        id={id}
        testId={id}
        onClick={onClick}
        ariaCurrent={active ? 'page' : undefined}
        className={`block rounded-lg px-4 py-2.5 text-body-md transition-colors ${
          active
            ? 'bg-primary-container font-medium text-primary'
            : 'text-on-surface hover:bg-surface-container'
        }`}
      >
        {label}
      </TransitionLink>
    )
  }

  return (
    <TransitionLink
      to={to}
      id={id}
      testId={id}
      onClick={onClick}
      ariaCurrent={active ? 'page' : undefined}
      className={`elan-nav-link text-body-sm transition-colors ${
        active ? 'font-medium text-primary' : 'text-on-surface-variant hover:text-on-background'
      }`}
    >
      {label}
    </TransitionLink>
  )
}
