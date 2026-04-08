import styles from './NavBar.module.css'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function NavBar() {
  return (
    <header className={styles.header} id="home">
      <div className={styles.brand}>
        <span className={styles.wordmark}>Elementum</span>
      </div>

      <nav className={styles.nav} aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.href} className={styles.link} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className={styles.cta} href="#newsletter">
        Get in touch
      </a>
    </header>
  )
}
