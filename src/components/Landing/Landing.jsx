import { motion } from 'framer-motion'
import { Heart, Mail } from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import { SparkleDoodle } from '../Decorations/Doodles'
import '../Decorations/Doodles.css'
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
            <SparkleDoodle size={17} className="landing__sparkle" />
            {config.hero.eyebrow}
          </motion.span>

          <motion.h1 className="landing__title" variants={item}>
            <span className="gradient-text">{config.hero.title[0]}</span>{' '}
            <span className="gradient-text landing__title-accent">
              {config.hero.title[1]}
            </span>
          </motion.h1>

          <motion.svg
            className="landing__underline"
            viewBox="0 0 260 14"
            fill="none"
            variants={item}
            aria-hidden="true"
          >
            <path
              d="M3 9.2c34-5.4 68-6.9 102-4.6 30 2 60 5.6 89 3.6 22-1.5 43-5.2 63-9.2"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M20 12.4c40-3.2 80-3.6 120-1.2 30 1.8 60 3.6 90 1.2"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.45"
            />
          </motion.svg>

          <motion.div className="landing__date" variants={item}>
            <SparkleDoodle size={15} className="landing__sparkle" />
            <span>{config.birthdayLabel}</span>
            <SparkleDoodle size={15} className="landing__sparkle" />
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

            {/* Парные пометки строго по углам рамки: без «уехавших» сердечек. */}
            <span className="landing__corner landing__corner--tl" aria-hidden="true">
              <Heart size={15} fill="var(--blue-500)" color="var(--blue-500)" />
            </span>
            <span className="landing__corner landing__corner--tr" aria-hidden="true">
              <Heart size={15} fill="var(--rose)" color="var(--rose)" />
            </span>
            <span className="landing__corner landing__corner--br" aria-hidden="true">
              <SparkleDoodle size={20} className="landing__sparkle" />
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
