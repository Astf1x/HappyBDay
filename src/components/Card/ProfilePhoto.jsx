import { motion } from 'framer-motion'

export default function ProfilePhoto({ src, alt }) {
  return (
    <motion.div
      className="profile-photo"
      initial={{ scale: 0, rotate: -6 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 16 }}
    >
      <img src={src} alt={alt} />
    </motion.div>
  )
}
