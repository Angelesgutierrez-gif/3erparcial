import { Text } from '../atoms'

export default function UserInfo({ name, email }) {
  return (
    <div className="user-info">
      <Text variant="title">{name}</Text>
      <Text variant="caption">{email}</Text>
    </div>
  )
}
