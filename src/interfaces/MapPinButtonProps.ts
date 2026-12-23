export interface MapPinButtonProps {
  id: string
  name: string
  neighborhood: string
  x: number
  y: number
  active: boolean
  selectPrefix: string
  onSelect: () => void
  testId?: string
}
