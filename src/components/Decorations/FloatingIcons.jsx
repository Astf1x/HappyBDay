import { Cloud, Sparkles } from 'lucide-react'
import './FloatingIcons.css'

export default function FloatingIcons() {
  return (
    <div className="floating-icons" aria-hidden="true">
      <div className="floating-icon floating-icon--tr">
        <Sparkles size={36} color="var(--gold-deep)" />
      </div>
      <div className="floating-icon floating-icon--bl">
        <Cloud size={38} color="var(--periwinkle)" />
      </div>
    </div>
  )
}
