import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Heart, RotateCcw, Sparkles } from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import { celebrate } from '../../utils/celebrate'
import './Final.css'

const HEART_COLORS = ['#f7a8c4', '#5b9bd5', '#8fa8f5', '#e6bf7a', '#b58fe0']

export default function Final({ onBack, onRestart }) {
  const [burst, setBurst] = useState(false)
  const timerRef = useRef(null)

  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        left: `${(index * 37 + 9) % 96}%`,
        delay: `${(index % 9) * 0.12}s`,
        size: 14 + (index % 5) * 5,
        color: HEART_COLORS[index % HEART_COLORS.length],
      })),
    [],
  )

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const handleHeart = () => {
    setBurst(true)
    celebrate({ hearts: true, duration: 2200 })

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setBurst(false), 2800)
  }

  return (
    <motion.div
      className="final-screen"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div className="final__glow" aria-hidden="true" />

      <motion.div
        className="final__content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      >
        <span className="final__eyebrow">
          <Sparkles size={14} />
          С днём рождения
        </span>

        <h1 className="final__title gradient-text">{config.final.title}</h1>

        <p className="final__message">{config.final.message}</p>

        <motion.button
          type="button"
          className="final__heart"
          onClick={handleHeart}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          aria-label={config.final.heartLabel}
        >
          <Heart size={54} fill="currentColor" color="currentColor" />
          <span>{config.final.heartLabel}</span>
        </motion.button>

        <AnimatePresence>
          {burst && (
            <motion.p
              className="final__burst-text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
            >
              {config.final.burst}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="final__actions">
          <GradientButton
            onClick={onBack}
            className="gradient-btn--ghost"
          >
            <Camera size={18} />
            Твои воспоминания
          </GradientButton>

          <GradientButton
            onClick={onRestart}
            className="gradient-btn--ghost"
          >
            <RotateCcw size={18} />
            В начало
          </GradientButton>
        </div>

        <p className="final__signature">{config.final.signature}</p>
      </motion.div>

      {burst && (
        <div className="final__hearts" aria-hidden="true">
          {hearts.map((heart, index) => (
            <span
              key={index}
              style={{
                left: heart.left,
                '--heart-delay': heart.delay,
                '--heart-size': `${heart.size}px`,
                '--heart-color': heart.color,
              }}
            >
              <Heart
                size={heart.size}
                fill="currentColor"
                color="currentColor"
              />
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )
}
