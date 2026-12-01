export default function Button({ children, onClick, variant = 'danger' }) {
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={onClick}>
      {children}
    </button>
  )
}
