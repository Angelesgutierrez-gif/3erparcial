export default function Text({ children, variant = 'body' }) {
  return <span className={`text text--${variant}`}>{children}</span>
}
