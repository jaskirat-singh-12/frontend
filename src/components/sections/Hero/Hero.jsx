import img1 from '../../../assets/images/img1.png'
import img2 from '../../../assets/images/img2.png'
import img3 from '../../../assets/images/img3.png'
import img4 from '../../../assets/images/img4.png'
import img5 from '../../../assets/images/img5.png'
import img6 from '../../../assets/images/img6.png'
import img7 from '../../../assets/images/img7.png'
import img9 from '../../../assets/images/img9.png'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="about" aria-label="Hero" className={styles.section}>
      <div className={styles.container}>
        
        
        <svg
          className={styles.squiggle}
          viewBox="0 0 120 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M90 10c-48 42-22 76 0 104 23 29 25 55 3 76-22 20-54 20-69 58"
            stroke="rgba(17,16,19,0.75)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M104 16c-50 44-26 82-2 112 26 33 28 62 2 86-23 22-57 22-76 64"
            stroke="rgba(255,109,109,0.55)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className={styles.purpleBlob} aria-hidden="true" />

        <header className={styles.header}>
          <h1 className={styles.h1}>
            The{' '}
            <span className={styles.thinkers}>
              thinkers<span className={styles.underline} aria-hidden="true" />
            </span>{' '}
            and
            <br />
            doers were ch<span className={styles.changingPinkPill}>anging</span>
            <br />
            the <span className={styles.greenPill}>status</span> Quo with
          </h1>

          <p className={styles.sub}>
            We are a team of strategists, designers communicators, researchers. Togeather,
            we belive that progress only hghappens when you refuse to play things safe.
          </p>
        </header>

        {/* Avatar positioning:
            - One relative stage, absolutely positioned images
            - Pixel-ish offsets tuned to screenshot
            - Media queries tighten positions on small screens */}
        <div className={styles.avatars} aria-label="Team avatars">
          <img className={`${styles.av} ${styles.avL1}`} src={img1} alt="" />
          <img className={`${styles.av} ${styles.avL2}`} src={img9} alt="" />
          <img className={`${styles.av} ${styles.avL3}`} src={img4} alt="" />

          <img className={`${styles.av} ${styles.avC1}`} src={img2} alt="" />
          <img className={`${styles.av} ${styles.avC2}`} src={img3} alt="" />

          <img className={`${styles.av} ${styles.avR1}`} src={img6} alt="" />
          <img className={`${styles.av} ${styles.avR2}`} src={img7} alt="" />
          <img className={`${styles.av} ${styles.avR3}`} src={img5} alt="" />
        </div>
      </div>
    </section>
  )
}
