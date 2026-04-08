import styles from './FeatureSplit.module.css'
import MediaCircle from '../../ui/MediaCircle/MediaCircle.jsx'
import triangle from '../../../assets/images/triangle.png'
export default function FeatureSplit({
  id,
  eyebrow,
  underline,
  pill,
  pill2,
  underline2,
  title,
  body,
  imageVariant = 'meeting',
  align = 'right',
  glow = false,
}) {
  const isRight = align === 'right'
  return (
    <section
      className={`${styles.section} ${glow ? styles.withGlow : ''}`}
      id={id}
    >
      <div className={styles.accentMark}/>
      <div className={`${styles.grid} ${isRight ? styles.right : styles.left}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 className={styles.title}>
            {underline ? (
              <span className={styles.underline}>{underline}</span>
            ) : pill2 ? (
              <span className={styles.pill2}>{pill2}</span>
            ) : null}
            <span className={styles.title}>{title}</span>
            {pill ? (
              <span className={styles.pill}>{pill}</span>
            ) : underline2 ? (
              <span className={styles.underline2}>{underline2}</span>
            ) : null}
          </h2>
          <p className={styles.body}>{body}</p>
        </div>

        <div className={styles.media}>
          <MediaCircle variant={imageVariant} />
          <div className={styles.cornerMark} aria-hidden="true" />
          <div className={styles.triangle} aria-hidden="true">
            <img src={triangle} alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}

