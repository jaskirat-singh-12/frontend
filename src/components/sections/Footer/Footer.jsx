import styles from './Footer.module.css'

const columns = [
  {
    title: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    title: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  },
  {
    title: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
  },
  {
    title: 'Terms & Policies',
    links: [
      '1498w Fulton ste, STE',
      '2D Chicgo, IL 63867.',
      '',
      '(123)456789000',
      '',
      'info@elementum.com',
    ],
  },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        {columns.map((c) => (
          <div key={c.title} className={styles.col}>
            <div className={styles.colTitle}>{c.title}</div>
            <ul className={styles.list}>
              {c.links.map((l) => (
                <li key={l}>
                  {l ? (
                    <a className={styles.link} href="#home">
                      {l}
                    </a>
                  ) : (
                    <span className={styles.spacer} aria-hidden="true" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <span>©2023 Elementum, All rights reserved</span>
      </div>
    </footer>
  )
}

