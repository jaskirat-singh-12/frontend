import { useMemo, useRef, useState } from 'react'
import styles from './Offer.module.css'
import OfferRow from './OfferRow.jsx'
import HoverPreview from './HoverPreview.jsx'
import img1 from '../../../assets/images/img1.png'
import img2 from '../../../assets/images/img2.png'
import img3 from '../../../assets/images/img3.png'

const items = [
  {
    title: 'Collaborative & partnership',
    desc: 'Office of multiple interest content',
    img: img1,
  },
  {
    title: 'We talk about our weight',
    desc: 'The hanger US Air force digital experimental',
    img: img2,
  },
  {
    title: 'Piloting digital confidence',
    desc: 'Delta faucet content, social, digital',
    img: img3,
  },
]

export default function Offer() {
  const boxRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })

  const anchorRect = useMemo(() => {
    const el = boxRef.current
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { width: r.width, height: r.height }
  }, [activeIndex])

  const active = activeIndex >= 0
  const activeItem = items[activeIndex] ?? null

  const onMove = (e) => {
    const el = boxRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setCursor({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  return (
    <section className={styles.section} id="offer">
      <svg
        className={styles.swoosh}
        viewBox="0 0 550 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 144c72-84 152-118 230-92 84 28 112 94 186 90 70-4 104-62 130-96"
          stroke="#FF6D6D"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <div className={styles.grid} ref={boxRef} onMouseMove={onMove}>
        <div className={styles.left}>
          <h2 className={styles.title}>
            <span className={`${styles.titleLine} ${styles.titleLineNoWrap}`}>
              What we{' '}<span className={styles.canPill}>can</span>
            </span>
            <span className={styles.titleLine}>
              <span className={styles.underline}>offer</span> you!
            </span>
          </h2>

          <div className={styles.meta}></div>
        </div>

        <div className={styles.list} role="list">
          {items.map((it, idx) => (
            <OfferRow
              key={it.title}
              title={it.title}
              left={it.desc}
              isActive={idx === activeIndex}
              onEnter={() => setActiveIndex(idx)}
              onLeave={() => setActiveIndex(-1)}
              onMove={onMove}
            />
          ))}
        </div>

        <HoverPreview
          active={active}
          src={activeItem?.img}
          alt={activeItem?.title ?? ''}
          anchorRect={anchorRect}
          cursor={cursor}
        />
      </div>
    </section>
  )
}

