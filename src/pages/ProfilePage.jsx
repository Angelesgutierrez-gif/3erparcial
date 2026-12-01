import { useState } from 'react'
import { Button } from '../components/atoms'
import { ProfileHeader, AccountSetting, SettingsMenu, BottomNav } from '../components/organisms'
import './ProfilePage.css'

export default function ProfilePage() {
  const [tab, setTab] = useState('profile')
  return (
    <main className="profile-page">
      <div className="profile-page__content">
        <ProfileHeader name="Sadek Hossen" email="sadekbranding@gmail.com" notifications={3} />
        <AccountSetting onClick={() => alert('Account setting')} />
        <SettingsMenu onSelect={(id) => alert(`Seleccionaste: ${id}`)} />
        <div className="profile-page__logout">
          <Button onClick={() => alert('Sesión cerrada')}>Logout</Button>
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </main>
  )
}
