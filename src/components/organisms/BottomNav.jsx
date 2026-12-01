import { NavItem } from '../molecules'

const tabs = [
  { id: 'home', icon: 'home', label: 'Inicio' },
  { id: 'calendar', icon: 'calendar', label: 'Calendario' },
  { id: 'profile', icon: 'user', label: 'Perfil' },
]

export default function BottomNav({ active = 'profile', onChange }) {
  return (
    <nav className="bottom-nav">
      {tabs.map((t) => (
        <NavItem
          key={t.id}
          icon={t.icon}
          label={t.label}
          active={active === t.id}
          onClick={() => onChange?.(t.id)}
        />
      ))}
    </nav>
  )
}
