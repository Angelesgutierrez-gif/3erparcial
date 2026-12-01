import {
  FiBell, FiUser, FiEdit, FiGlobe, FiMessageCircle,
  FiStar, FiArrowUpCircle, FiChevronRight, FiHome, FiCalendar,
} from 'react-icons/fi'

const icons = {
  bell: FiBell,
  account: FiUser,
  edit: FiEdit,
  language: FiGlobe,
  feedback: FiMessageCircle,
  star: FiStar,
  upgrade: FiArrowUpCircle,
  chevron: FiChevronRight,
  home: FiHome,
  calendar: FiCalendar,
  user: FiUser,
}

export default function Icon({ name, size = 20 }) {
  const Component = icons[name]
  return Component ? <Component size={size} /> : null
}
