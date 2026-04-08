import styles from './FloatingShapes.module.css'

export default function FloatingShapes() {
  return (
    <div className={styles.decor} aria-hidden="true">
      <div className={styles.pinkGlow} />

      <div className={styles.diamond} />
      <div className={styles.diamond2} />

      <svg
        className={styles.scribble}
        viewBox="0 0 1200 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 155c110-125 215-98 289-42 87 65 148 87 220 70 82-19 124-96 209-92 92 4 120 104 218 125 92 20 164-51 248-122"
          stroke="rgba(255,93,93,0.55)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M78 410c80-80 172-132 267-108 117 29 128 140 251 132 130-8 166-167 304-168 128-1 180 150 292 152"
          stroke="rgba(255,93,93,0.35)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

