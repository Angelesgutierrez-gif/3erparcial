import { MenuItem } from '../molecules'

export default function AccountSetting({ onClick }) {
  return (
    <section className="card">
      <MenuItem
        icon="account"
        label="Account setting"
        trailingIcon="edit"
        onClick={onClick}
      />
    </section>
  )
}
