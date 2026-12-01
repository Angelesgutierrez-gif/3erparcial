export default function Avatar({ src, name = '', size = 48 }) {
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
  return src ? (
    <img className="avatar" src={src} alt={name} style={{ width: size, height: size }} />
  ) : (
    <div className="avatar avatar--initials" style={{ width: size, height: size }}>
      {initials}
    </div>
  )
}
