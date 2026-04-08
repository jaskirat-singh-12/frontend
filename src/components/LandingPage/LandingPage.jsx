import styles from './LandingPage.module.css'
import NavBar from '../NavBar/NavBar.jsx'
import Hero from '../sections/Hero/Hero.jsx'
import FeatureSplit from '../sections/FeatureSplit/FeatureSplit.jsx'
import Offer from '../sections/Offer/Offer.jsx'
import Testimonials from '../sections/Testimonials/Testimonials.jsx'
import Newsletter from '../sections/Newsletter/Newsletter.jsx'
import Footer from '../sections/Footer/Footer.jsx'

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <NavBar />
        <main className={styles.main}>
          <Hero />
          <FeatureSplit
            id="services"
            underline= "Tomorrow"
            title=" should be better than"
            pill=" today "
            body="We are a team of strategists, designers communicators, researchers.
                  Togeather, we belive that progress only happens when you refuse
                  to play things safe."
            imageVariant="meeting"
            align="right"
            glow
          />
          <FeatureSplit
            id="contact"
            pill2="See "
            underline2=" progress "
            title="how we can help you"
            body="We add a layer of fearless insights and action that allows change
                  makers to accelerate their progress in areas such as brand, design
                  digital, comms and social research."
            imageVariant="workshop"
            align="left"
          />
          <Offer />
          <Testimonials />
          <div className={styles.mintBand}>
            <Newsletter />
            <Footer />
          </div>
        </main>
      </div>
    </div>
  )
}
