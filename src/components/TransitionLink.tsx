import { Link } from 'react-router-dom'
import { useViewTransitionLink } from '../hooks/useViewTransitionLink'
import type { TransitionLinkProps } from '../interfaces/TransitionLinkProps'

export function TransitionLink({
  to,
  children,
  className,
  state,
  onClick,
  id,
  testId,
  ariaLabel,
  ariaCurrent,
}: TransitionLinkProps) {
  const handleTransition = useViewTransitionLink()

  return (
    <Link
      id={id ?? testId}
      data-testid={testId}
      to={to}
      state={state}
      className={className}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      onClick={(event) => handleTransition(event, to, state, onClick)}
    >
      {children}
    </Link>
  )
}
