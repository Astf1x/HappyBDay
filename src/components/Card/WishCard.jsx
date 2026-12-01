import { motion } from 'framer-motion'
import { useTypewriter } from '../../hooks/useTypewriter'

export default function WishCard({ text, emoji, bg, delay = 0 }) {
  const { displayed } = useTypewriter(text, 16, delay * 700, true)

  return (
    <motion.div
      className="wish-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
      style={{ background: bg }}
    >
      {displayed} {emoji}
    </motion.div>
  )
}
