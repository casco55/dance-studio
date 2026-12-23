import type { IconType } from 'react-icons'
import {
  FiAward,
  FiCalendar,
  FiCheck,
  FiClock,
  FiCompass,
  FiInstagram,
  FiMapPin,
  FiMusic,
  FiShield,
  FiStar,
  FiUsers,
  FiYoutube,
} from 'react-icons/fi'
import { FaTiktok } from 'react-icons/fa6'

export const contentIconRegistry: Record<string, IconType> = {
  sparkles: FiStar,
  users: FiUsers,
  music: FiMusic,
  shield: FiShield,
  award: FiAward,
  calendar: FiCalendar,
  clock: FiClock,
  compass: FiCompass,
  mappin: FiMapPin,
  check: FiCheck,
  instagram: FiInstagram,
  youtube: FiYoutube,
  tiktok: FaTiktok,
}
