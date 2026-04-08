import styles from './MediaCircle.module.css'
import meetingImg from '../../../assets/images/img3.png'
import workshopImg from '../../../assets/images/img1.png'

const variants = {
  meeting: {
    title: 'Meeting',
    subtitle: 'Strategy session',
    hue: 205,
    src: meetingImg,
  },
  workshop: {
    title: 'Workshop',
    subtitle: 'Collaborative planning',
    hue: 150,
    src: workshopImg,
  },
}

export default function MediaCircle({ variant = 'meeting' }) {
  const v = variants[variant] ?? variants.meeting

  return (
    <div className={styles.wrap} style={{ '--h': v.hue }}>
      <div className={styles.ring} aria-hidden="true" />
      <div className={styles.photo}>
        <img className={styles.photoImg} src={v.src} alt={v.title} />
        
      </div>
    </div>
  )
}

