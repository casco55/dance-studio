import { resolveTestId } from '../../helpers/resolveTestId'
import type { FooterSocialLinkProps } from '../../interfaces/FooterSocialLinkProps'
import { ContentIcon } from '../../components/ContentIcon'

export function FooterSocialLink({
  label,
  href,
  icon,
  testId,
}: FooterSocialLinkProps) {
  const id = resolveTestId(testId, 'footer-social', label)

  return (
    <a
      id={id}
      data-testid={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface-variant transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
    >
      <ContentIcon name={icon} className="h-4 w-4" />
    </a>
  )
}
