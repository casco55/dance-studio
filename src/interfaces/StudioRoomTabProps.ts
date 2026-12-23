export interface StudioRoomTabProps {
  name: string
  location: string
  dimensions: string
  active: boolean
  onSelect: () => void
  testId?: string
}
