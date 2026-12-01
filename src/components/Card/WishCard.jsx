import { motion } from 'framer-motion'
import { useTypewriter } from '../../hooks/useTypewriter'
import { Doodle } from '../Decorations/Doodles'
import '../Decorations/Doodles.css'

export default function WishCard({ text, doodle, bg, delay = 0 }) {
  const { displayed } = useTypewriter(text, 16, delay * 700, true)

  return (
    <motion.div
      className="wish-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
      style={{ background: bg }}
    >
      <span className="wish-card__doodle" aria-hidden="true">
        <Doodle name={doodle} size={30} />
      </span>
      {displayed}
    </motion.div>
  )
}
