import { motion } from 'framer-motion'
import { Heart, Mail, Sparkles } from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import './Landing.css'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.25 },
  },
  exit: { opacity: 0, y: -30, transition: { duration: 0.35 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const photoAnim = {
  hidden: { scale: 0.86, opacity: 0, rotate: -2 },
  show: {
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay: 0.35 },
  },
}

const floatHeart = {
  hidden: { scale: 0 },
  show: (i) => ({
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
      delay: 0.9 + i * 0.12,
    },
  }),
}

export default function Landing({ onOpen }) {
  return (
    <motion.div
      className="landing"
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <div className="landing__content">
        <div className="landing__left">
          <motion.span className="landing__eyebrow" variants={item}>
            <Sparkles size={14} />
            {config.hero.eyebrow}
          </motion.span>

          <motion.h1 className="landing__title" variants={item}>
            <span className="gradient-text">{config.hero.title[0]}</span>{' '}
            <span className="gradient-text landing__title-accent">
              {config.hero.title[1]}
            </span>
          </motion.h1>

          <motion.div className="landing__date" variants={item}>
            <Sparkles size={15} />
            <span>{config.birthdayLabel}</span>
            <Sparkles size={15} />
          </motion.div>

          <motion.span className="landing__subtitle" variants={item}>
            {config.hero.subtitle}
          </motion.span>

          <motion.div variants={item} className="landing__cta">
            <GradientButton onClick={onOpen} layoutId="main-action">
              <Mail size={20} />
              {config.hero.cta}
            </GradientButton>
          </motion.div>

          <motion.p className="landing__note" variants={item}>
            Сегодня всё для тебя. И даже немного больше.
          </motion.p>
        </div>

        <motion.div className="landing__right" variants={photoAnim}>
          <div className="landing__photo-wrapper">
            <div className="landing__photo-glow" />
            <div className="landing__photo-ring">
              <img src={config.profilePhoto} alt={config.name} />
            </div>

            <div className="landing__name">
              <Heart size={14} fill="currentColor" color="currentColor" />
              <span>{config.name}</span>
              <Heart size={14} fill="currentColor" color="currentColor" />
            </div>

            <div className="landing__float-hearts" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className={`landing__float-heart landing__float-heart--${i}`}
                  custom={i}
                  variants={floatHeart}
                  initial="hidden"
                  animate="show"
                >
                  <Heart
                    size={15 + i * 3}
                    fill={i % 2 ? 'var(--rose)' : 'var(--blue-500)'}
                    color={i % 2 ? 'var(--rose)' : 'var(--blue-500)'}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
