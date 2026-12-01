import { Avatar } from '../atoms'
import { UserInfo, NotificationBell } from '../molecules'

export default function ProfileHeader({ name, email, avatar, notifications = 0 }) {
  return (
    <section className="card profile-header">
      <Avatar src={avatar} name={name} size={48} />
      <UserInfo name={name} email={email} />
      <div className="profile-header__bell">
        <NotificationBell count={notifications} />
      </div>
    </section>
  )
}
