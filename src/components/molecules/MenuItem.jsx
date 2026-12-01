import { Icon, Text } from '../atoms'

export default function MenuItem({ icon, label, trailingIcon = 'chevron', onClick }) {
  return (
    <button type="button" className="menu-item" onClick={onClick}>
      <span className="menu-item__icon"><Icon name={icon} size={20} /></span>
      <span className="menu-item__label"><Text>{label}</Text></span>
      <span className="menu-item__trailing"><Icon name={trailingIcon} size={18} /></span>
    </button>
  )
}
