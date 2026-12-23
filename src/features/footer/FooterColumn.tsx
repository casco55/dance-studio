import { resolveTestId } from '../../helpers/resolveTestId'
import type { FooterColumnProps } from '../../interfaces/FooterColumnProps'
import { FooterLinkItem } from './FooterLinkItem'

export function FooterColumn({ title, links, testId }: FooterColumnProps) {
  const id = resolveTestId(testId, 'footer-col', title)

  return (
    <div id={id} data-testid={id}>
      <h3 className="font-mono text-mono-sm uppercase tracking-widest text-on-surface">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => (
          <FooterLinkItem key={link.label} {...link} />
        ))}
      </ul>
    </div>
  )
}
