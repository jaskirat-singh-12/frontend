import styles from './OfferRow.module.css'

export default function OfferRow({
  title,
  left,
  onEnter,
  onLeave,
  onMove,
  isActive,
}) {
  return (
    <a
      className={`${styles.row} ${isActive ? styles.active : ''}`}
      href="#contact"
      role="listitem"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
    >
      <div className={styles.left}>{left}</div>
      <div className={styles.title}>{title}</div>
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </a>
  )
}

