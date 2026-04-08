import styles from './Testimonials.module.css'
import img1 from '../../../assets/images/img1.png'
import img2 from '../../../assets/images/img2.png'
import img3 from '../../../assets/images/img3.png'
import img4 from '../../../assets/images/img4.png'
import img5 from '../../../assets/images/img5.png'
import img6 from '../../../assets/images/img6.png'
import img7 from '../../../assets/images/img7.png'

export default function Testimonials() {
  return (
    <section className={styles.section} aria-label="Testimonials">
      <div className={styles.decor} aria-hidden="true">
        <img className={`${styles.avatar} ${styles.a1}`} src={img6} alt="" />
        <img className={`${styles.avatar} ${styles.a2}`} src={img7} alt="" />
        <img className={`${styles.avatar} ${styles.a3}`} src={img2} alt="" />
        <img className={`${styles.avatar} ${styles.a4}`} src={img3} alt="" />
        <img className={`${styles.avatar} ${styles.a5}`} src={img1} alt="" />
        <img className={`${styles.avatar} ${styles.a6}`} src={img4} alt="" />
        <img className={`${styles.avatar} ${styles.a7}`} src={img5} alt="" />
      </div>

      <header className={styles.header}>
        <h2 className={styles.heading}>
          <span className={styles.whatPill}>What</span> our customer
          <br />
          says <span className={styles.aboutUnderline}>About Us</span>
        </h2>
      </header>

      <figure className={styles.card} aria-label="Testimonial">
        <p className={styles.quote}>
          Elementum delivered the site with inthe timeline as they requested.
          Inthe end, the client found a 50% increase in traffic with in days
          since its launch. They also had an impressive ability to use
          technologies that the company hasn&apos;t used, which have also proved to
          be easy to use and reliable
        </p>
      </figure>
    </section>
  )
}

