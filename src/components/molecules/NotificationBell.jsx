import { Icon, Badge } from '../atoms'

export default function NotificationBell({ count = 0, onClick }) {
  return (
    <button type="button" className="bell" onClick={onClick} aria-label="Notificaciones">
      <Icon name="bell" size={20} />
      <Badge count={count} />
    </button>
  )
}
