import { useEffect, useMemo, useRef, useState } from 'react'
import styles from './HoverPreview.module.css'

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

export default function HoverPreview({ active, src, alt, anchorRect, cursor }) {
  const rafRef = useRef(0)
  const circleRef = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [size, setSize] = useState(140)

  const target = useMemo(() => {
    if (!anchorRect) return { x: 0, y: 0 }

    const padding = 12
    const x = clamp(cursor.x + 34, padding, anchorRect.width - size - padding)
    const y = clamp(
      cursor.y - size / 2,
      padding,
      anchorRect.height - size - padding,
    )
    return { x, y }
  }, [anchorRect, cursor.x, cursor.y, size])

  // Keep cursor-follow clamping accurate by reading the actual rendered preview size.
  useEffect(() => {
    if (!circleRef.current) return

    const el = circleRef.current
    const update = () => setSize(el.getBoundingClientRect().width || 140)
    update()

    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return

    const tick = () => {
      setPos((p) => ({
        x: p.x + (target.x - p.x) * 0.10,
        y: p.y + (target.y - p.y) * 0.10,
      }))
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, target.x, target.y])

  if (!anchorRect) return null

  return (
    <div
      className={`${styles.preview} ${active ? styles.active : ''}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <div ref={circleRef} className={styles.circle}>
        <img className={styles.img} src={src} alt={alt} />
      </div>
    </div>
  )
}

