import { motion } from 'framer-motion'
import './GradientButton.css'

export default function GradientButton({
  children,
  onClick,
  layoutId,
  className = '',
  ...props
}) {
  return (
    <motion.button
      type="button"
      className={`gradient-btn ${className}`.trim()}
      onClick={onClick}
      layoutId={layoutId}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
