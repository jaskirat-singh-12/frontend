import styles from './AvatarRow.module.css'
import Avatar from '../Avatar/Avatar.jsx'
import img1 from '../../../assets/images/img1.png'
import img2 from '../../../assets/images/img2.png'
import img3 from '../../../assets/images/img3.png'
import img4 from '../../../assets/images/img4.png'

const people = [
  { name: 'Person 1', hue: 210, src: img1 },
  { name: 'Person 2', hue: 330, src: img2 },
  { name: 'Person 3', hue: 165, src: img3 },
  { name: 'Person 4', hue: 48, src: img4 },
  { name: 'Person 5', hue: 280, src: img2 },
  { name: 'Person 6', hue: 14, src: img1 },
  { name: 'Person 7', hue: 120, src: img4 },
]

export default function AvatarRow() {
  return (
    <div className={styles.wrap} aria-label="Team members">
      {people.map((p) => (
        <Avatar key={p.name} name={p.name} hue={p.hue} src={p.src} />
      ))}
    </div>
  )
}
