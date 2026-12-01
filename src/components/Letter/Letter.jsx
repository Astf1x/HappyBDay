import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Camera, Heart, MailOpen } from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import './Letter.css'

export default function Letter({ onBack, onNext }) {
  const [opened, setOpened] = useState(false)

  return (
    <motion.div
      className="letter-screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.35 } }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <button className="letter__back" onClick={onBack} aria-label="Назад">
        <ArrowLeft size={21} />
      </button>

      <div className="letter-scene">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="envelope"
              className="envelope-wrap"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -36, scale: 0.96, transition: { duration: 0.3 } }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <button
                type="button"
                className="envelope"
                onClick={() => setOpened(true)}
                aria-label="Открыть письмо"
              >
                <span className="envelope__back" aria-hidden="true" />
                <span className="envelope__letter-peek" aria-hidden="true" />
                <span className="envelope__front" aria-hidden="true" />
                <span className="envelope__flap" aria-hidden="true" />
                <span className="envelope__seal" aria-hidden="true">
                  <Heart size={20} fill="currentColor" color="currentColor" />
                </span>
              </button>

              <motion.p
                className="envelope__hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Тебе письмо. Нажми, чтобы открыть
              </motion.p>
            </motion.div>
          ) : (
            <motion.article
              key="letter"
              className="letter-paper"
              initial={{ opacity: 0, y: 130, rotateX: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="letter-paper__stamp" aria-hidden="true">
                <Heart size={12} fill="currentColor" color="currentColor" />
              </div>

              <header className="letter-paper__header">
                <span className="letter-paper__eyebrow">
                  <MailOpen size={15} />
                  Тебе письмо
                </span>
                <span className="letter-paper__date">{config.birthdayLabel}</span>
              </header>

              <h2 className="letter-paper__greeting gradient-text">
                {config.letter.greeting}
              </h2>

              <div className="letter-paper__body">
                {config.letter.paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + index * 0.14, duration: 0.55 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.p
                className="letter-paper__signature"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.95, duration: 0.6 }}
              >
                {config.letter.signature}
              </motion.p>

              {config.letter.ps && (
                <motion.p
                  className="letter-paper__ps"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.15, duration: 0.6 }}
                >
                  {config.letter.ps}
                </motion.p>
              )}

              <motion.div
                className="letter-paper__footer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                <GradientButton onClick={onNext}>
                  <Camera size={20} />
                  Твои воспоминания
                </GradientButton>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
