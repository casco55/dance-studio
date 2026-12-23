import { useState } from 'react'
import home from '../content/home.json'

export function useRoomPreview() {
  const [activeRoomId, setActiveRoomId] = useState<string>(home.spacesPreview.rooms[0].id)

  const activeRoom =
    home.spacesPreview.rooms.find((room) => room.id === activeRoomId) ??
    home.spacesPreview.rooms[0]

  return { activeRoomId, setActiveRoomId, activeRoom }
}
