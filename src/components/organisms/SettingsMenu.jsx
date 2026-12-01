import { MenuItem } from '../molecules'

const defaultItems = [
  { id: 'language', icon: 'language', label: 'Language' },
  { id: 'feedback', icon: 'feedback', label: 'Feedback' },
  { id: 'rate', icon: 'star', label: 'Rate us' },
  { id: 'version', icon: 'upgrade', label: 'New Version' },
]

export default function SettingsMenu({ items = defaultItems, onSelect }) {
  return (
    <section className="card">
      {items.map((item) => (
        <MenuItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          onClick={() => onSelect?.(item.id)}
        />
      ))}
    </section>
  )
}
