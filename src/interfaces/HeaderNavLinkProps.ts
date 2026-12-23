export interface HeaderNavLinkProps {
  label: string
  to: string
  active: boolean
  mobile?: boolean
  onClick?: () => void
  testId?: string
}
