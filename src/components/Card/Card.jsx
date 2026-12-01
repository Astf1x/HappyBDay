import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Flame, Heart } from 'lucide-react'
import { config } from '../../config'
import ProfilePhoto from './ProfilePhoto'
import WishCard from './WishCard'
import GradientButton from '../UI/GradientButton'
import './Card.css'

const heartVariant = {
  hidden: { scale: 0 },
  show: (i) => ({
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
      delay: 0.9 + i * 0.08,
    },
  }),
}

export default function Card({ onBack, onNext }) {
  return (
    <motion.div
      className="card-screen"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.35 } }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
    >
      <motion.div className="card" layoutId="main-action">
        <button className="card__back" onClick={onBack} aria-label="Назад">
          <ArrowLeft size={21} />
        </button>

        <div className="card__header">
          <ProfilePhoto src={config.profilePhoto} alt={config.name} />
          <div className="card__header-text">
            <span className="card__eyebrow">Сегодня твой день</span>
            <motion.h2
              className="card__title gradient-text"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.15 }}
            >
              {config.letterTitle}
            </motion.h2>
            <motion.div
              className="card__date"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Calendar size={16} />
              {config.birthdayLabel}
            </motion.div>
          </div>
        </div>

        <p className="card__intro">
          Здесь несколько слов, которые я хотел сказать тебе сегодня. И ещё
          одно маленькое желание — его нужно загадать совсем скоро.
        </p>

        <div className="card__wishes">
          {config.wishes.map((wish, i) => (
            <WishCard
              key={i}
              text={wish.text}
              doodle={wish.doodle}
              bg={wish.bg}
              delay={0.45 + i * 0.18}
            />
          ))}
        </div>

        <div className="card__hearts" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={heartVariant}
              initial="hidden"
              animate="show"
            >
              <Heart
                size={22}
                fill={i % 2 ? 'var(--rose)' : 'var(--blue-500)'}
                color={i % 2 ? 'var(--rose)' : 'var(--blue-500)'}
              />
            </motion.div>
          ))}
        </div>

        <div className="card__footer">
          <GradientButton onClick={onNext}>
            <Flame size={20} />
            Задуть свечи
          </GradientButton>
        </div>
      </motion.div>
    </motion.div>
  )
}
