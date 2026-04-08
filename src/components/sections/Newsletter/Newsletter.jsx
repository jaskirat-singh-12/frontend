import styles from './Newsletter.module.css'

export default function Newsletter() {
  return (
    <section className={styles.section} id="newsletter">
      <div className={styles.inner}>
        <svg
          className={styles.redArrows}
          viewBox="0 0 320 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M112 46c26-22 56-28 90-18"
            stroke="rgba(255,109,109,0.7)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M208 28l-12-2 6 10"
            stroke="rgba(255,109,109,0.7)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M146 64c26-22 56-28 90-18"
            stroke="rgba(255,109,109,0.55)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M242 46l-12-2 6 10"
            stroke="rgba(255,109,109,0.55)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <h2 className={styles.title}>
          Subscribe to
          <br />
          our newsletter
        </h2>
        <p className={styles.sub}>To make your stay special and even more memorable</p>
        <button className={styles.button} type="button">
          Subscribe Now
        </button>

        <div className={styles.purpleShape} aria-hidden="true" />
      </div>
    </section>
  )
}

