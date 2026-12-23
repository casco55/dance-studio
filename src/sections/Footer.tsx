import footerContent from '../content/footer.json'
import { FooterColumn } from '../features/footer/FooterColumn'
import { FooterHoursItem } from '../features/footer/FooterHoursItem'
import { FooterSocialLink } from '../features/footer/FooterSocialLink'

export function Footer() {
  return (
    <footer
      id="site-footer"
      data-testid="site-footer"
      className="border-t border-outline-variant bg-surface-container text-on-surface"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-secondary/60 bg-inverse-surface font-display text-headline-sm font-semibold text-inverse-on-surface"
              >
                É
              </span>
              <div className="leading-none">
                <p className="font-display text-headline-sm font-semibold tracking-wider text-on-background">
                  {footerContent.brand.name}
                </p>
                <p className="mt-0.5 font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">
                  {footerContent.brand.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-body-sm text-on-surface-variant">
              {footerContent.brand.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {footerContent.socials.map((social) => (
                <FooterSocialLink key={social.label} {...social} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerContent.columns.map((column) => (
              <FooterColumn key={column.title} {...column} />
            ))}
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-mono-sm uppercase tracking-widest text-on-surface">
              {footerContent.hours.title}
            </h3>
            <div className="mt-4 rounded-xl border border-outline-variant bg-surface p-4">
              {footerContent.hours.entries.map((entry) => (
                <FooterHoursItem key={entry.days} {...entry} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-outline-variant pt-6 text-body-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <p>{footerContent.legal.copyright}</p>
          <p className="font-mono text-mono-sm uppercase">{footerContent.legal.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
