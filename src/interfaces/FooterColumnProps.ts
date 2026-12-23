import type { FooterLinkItemProps } from './FooterLinkItemProps'

export interface FooterColumnProps {
  title: string
  links: readonly FooterLinkItemProps[]
  testId?: string
}
