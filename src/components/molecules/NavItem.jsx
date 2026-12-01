import { Icon } from '../atoms'

export default function NavItem({ icon, active = false, label, onClick }) {
  return (
    <button
      type="button"
      className={`nav-item ${active ? 'nav-item--active' : ''}`}
      onClick={onClick}
      aria-label={label}
    >
      <Icon name={icon} size={26} />
    </button>
  )
}
