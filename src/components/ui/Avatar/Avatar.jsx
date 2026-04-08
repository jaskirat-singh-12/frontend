import styles from './Avatar.module.css'

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('')
}

export default function Avatar({ name, hue = 210, src }) {
  return (
    <div
      className={styles.avatar}
      title={name}
      aria-label={name}
      style={{
        '--h': hue,
      }}
    >
      {src ? (
        <img className={styles.img} src={src} alt={name} loading="lazy" />
      ) : (
        <span className={styles.text}>{initials(name)}</span>
      )}
    </div>
  )
}
