import { HeartDoodle, SparkleDoodle } from './Doodles'
import './FloatingIcons.css'
import './Doodles.css'

export default function FloatingIcons() {
  return (
    <div className="floating-icons" aria-hidden="true">
      <div className="floating-icon floating-icon--tr">
        <SparkleDoodle size={34} className="floating-icon__gold" />
      </div>
      <div className="floating-icon floating-icon--bl">
        <HeartDoodle size={32} className="floating-icon__blue" />
      </div>
    </div>
  )
}
