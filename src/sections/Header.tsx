import { FiMenu, FiX } from 'react-icons/fi'
import { useLocation } from 'react-router-dom'
import headerContent from '../content/header.json'
import site from '../content/site.json'
import { useMobileMenu } from '../hooks/useMobileMenu'
import { useScrolledHeader } from '../hooks/useScrolledHeader'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { useTheme } from '../hooks/useTheme'
import { ThemeToggle } from '../components/ThemeToggle'
import { TransitionLink } from '../components/TransitionLink'
import { BrandLogo } from '../features/header/BrandLogo'
import { HeaderNavLink } from '../features/header/HeaderNavLink'

export function Header() {
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()
  const { isOpen, toggle, close } = useMobileMenu()
  const scrolled = useScrolledHeader()
  const scrollProgress = useScrollProgress()

  return (
    <header
      id="site-header"
      data-testid="site-header"
      className={`site-header-transition sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'elan-glass-header border-b border-outline-variant shadow-xs'
          : 'border-b border-transparent bg-background/85 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <BrandLogo
          name={headerContent.brand.name}
          subtitle={headerContent.brand.subtitle}
          ariaLabel={headerContent.brand.ariaLabel}
          testId={headerContent.brand.testId}
          onClick={close}
        />

        <nav
          id="primary-navigation"
          data-testid="primary-navigation"
          aria-label={site.ui.primaryNavAria}
          className="hidden items-center gap-6 xl:flex"
        >
          {headerContent.navLinks.map((link) => (
            <HeaderNavLink
              key={link.to}
              label={link.label}
              to={link.to}
              active={pathname === link.to}
              testId={link.testId}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle
            theme={theme}
            onToggle={toggleTheme}
            lightLabel={headerContent.themeToggle.lightLabel}
            darkLabel={headerContent.themeToggle.darkLabel}
            testId={headerContent.themeToggle.testId}
          />

          <TransitionLink
            to={headerContent.cta.to}
            testId={headerContent.cta.testId}
            onClick={close}
            className="elan-cta-stage hidden rounded-full bg-primary px-5 py-2.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover sm:inline-flex"
          >
            {headerContent.cta.label}
          </TransitionLink>

          <button
            type="button"
            id={headerContent.mobileMenu.testId}
            data-testid={headerContent.mobileMenu.testId}
            aria-label={
              isOpen ? headerContent.mobileMenu.closeLabel : headerContent.mobileMenu.openLabel
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={toggle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface hover:border-secondary hover:text-primary xl:hidden cursor-pointer"
          >
            {isOpen ? (
              <FiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Editorial reading / scroll progress line */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-primary via-secondary to-primary transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-navigation-drawer"
        data-testid="mobile-navigation-drawer"
        className={`accordion-panel xl:hidden ${isOpen ? 'border-t border-outline-variant bg-background' : ''}`}
        data-open={isOpen ? 'true' : 'false'}
      >
        <div>
          <nav
            aria-label={site.ui.mobileNavAria}
            className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {headerContent.navLinks.map((link) => (
              <HeaderNavLink
                key={link.to}
                label={link.label}
                to={link.to}
                active={pathname === link.to}
                mobile
                onClick={close}
                testId={link.testId}
              />
            ))}
            <div className="mt-3 border-t border-outline-variant pt-3">
              <TransitionLink
                to={headerContent.cta.to}
                testId="mobile-cta-trial"
                onClick={close}
                className="elan-cta-stage inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
              >
                {headerContent.cta.label}
              </TransitionLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
