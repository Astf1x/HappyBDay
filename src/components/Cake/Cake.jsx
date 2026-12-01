import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Sparkles, Wind } from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import { celebrate } from '../../utils/celebrate'
import './Cake.css'

const CANDLE_COLORS = ['#8fa8f5', '#f7a8c4', '#e6bf7a', '#b58fe0', '#9dccf6']

// Свечи ставим рядами: так на торте они не сливаются в огненные пятна
// и каждую из 19 свечей видно отдельно — и на десктопе, и на телефоне.
// Ширина рядов повторяет овал верхушки: крайние ряды чуть уже центрального.
const CANDLE_ROWS = [
  { y: 21, xs: [14.5, 28.7, 42.9, 57.1, 71.3, 85.5] },
  { y: 50, xs: [6, 20.7, 35.3, 50, 64.7, 79.3, 94] },
  { y: 79, xs: [14.5, 28.7, 42.9, 57.1, 71.3, 85.5] },
]

function buildCandleLayout(count) {
  const positions = []

  for (const row of CANDLE_ROWS) {
    for (const x of row.xs) {
      if (positions.length >= count) return positions
      positions.push({ x, y: row.y })
    }
  }

  return positions
}

function SpiderEmblem() {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false">
      <g fill="#181318">
        <ellipse cx="32" cy="36" rx="7.4" ry="11.6" />
        <circle cx="32" cy="22" r="5" />
        <g fill="none" stroke="#181318" strokeWidth="3.2" strokeLinecap="round">
          <path d="M27 29c-5-1-9-4-12-9" />
          <path d="M26 34c-6 0-11-2-15-6" />
          <path d="M26 39c-6 2-11 1-16-2" />
          <path d="M27 44c-5 3-9 7-11 12" />
          <path d="M37 29c5-1 9-4 12-9" />
          <path d="M38 34c6 0 11-2 15-6" />
          <path d="M38 39c6 2 11 1 16-2" />
          <path d="M37 44c5 3 9 7 11 12" />
        </g>
      </g>
    </svg>
  )
}

export default function Cake({ onBack, onNext }) {
  const total = Math.max(1, config.cake?.candles ?? 19)
  const layout = useMemo(() => buildCandleLayout(total), [total])

  const [lit, setLit] = useState(() => Array(total).fill(true))
  const [smoking, setSmoking] = useState(() => new Set())
  const [complete, setComplete] = useState(false)
  const [dragging, setDragging] = useState(false)

  const litRef = useRef(lit)
  const finishedRef = useRef(false)
  const topRef = useRef(null)
  const candleRefs = useRef([])
  const timersRef = useRef([])

  useEffect(() => {
    litRef.current = lit
  }, [lit])

  useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout)
    },
    [],
  )

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    setComplete(true)
    celebrate()
  }, [])

  const extinguish = useCallback(
    (index) => {
      if (index < 0 || index >= total) return
      if (!litRef.current[index]) return

      const next = [...litRef.current]
      next[index] = false
      litRef.current = next
      setLit(next)

      setSmoking((prev) => {
        const nextSet = new Set(prev)
        nextSet.add(index)
        return nextSet
      })

      const smokeTimer = setTimeout(() => {
        setSmoking((prev) => {
          if (!prev.has(index)) return prev
          const nextSet = new Set(prev)
          nextSet.delete(index)
          return nextSet
        })
      }, 1500)
      timersRef.current.push(smokeTimer)

      if (next.every((value) => !value)) finish()
    },
    [finish, total],
  )

  const blowAt = useCallback(
    (clientX, clientY) => {
      const top = topRef.current
      if (!top) return

      let nearest = -1
      let minDistance = Infinity

      for (let i = 0; i < total; i++) {
        if (!litRef.current[i]) continue
        const element = candleRefs.current[i]
        if (!element) continue

        const rect = element.getBoundingClientRect()
        const dx = clientX - (rect.left + rect.width / 2)
        const dy = clientY - (rect.top + rect.height / 2)
        const distance = Math.hypot(dx, dy)

        if (distance < minDistance) {
          minDistance = distance
          nearest = i
        }
      }

      const topRect = top.getBoundingClientRect()
      const threshold = Math.max(24, topRect.width * 0.055)

      if (nearest !== -1 && minDistance <= threshold) {
        extinguish(nearest)
      }
    },
    [extinguish, total],
  )

  const handlePointerDown = useCallback(
    (event) => {
      if (complete) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      setDragging(true)
      blowAt(event.clientX, event.clientY)
    },
    [blowAt, complete],
  )

  useEffect(() => {
    if (!dragging) return

    const handleMove = (event) => blowAt(event.clientX, event.clientY)
    const stop = () => setDragging(false)

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
  }, [blowAt, dragging])

  const blowAll = useCallback(() => {
    const indices = litRef.current
      .map((value, index) => (value ? index : -1))
      .filter((index) => index >= 0)

    indices.forEach((index, order) => {
      const timer = setTimeout(() => extinguish(index), order * 80)
      timersRef.current.push(timer)
    })
  }, [extinguish])

  const remaining = lit.filter(Boolean).length
  const blown = total - remaining
  const progress = total ? (blown / total) * 100 : 0

  return (
    <motion.div
      className="cake-screen"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.35 } }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <motion.div
        className="cake-panel"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
      >
        <button className="cake__back" onClick={onBack} aria-label="Назад">
          <ArrowLeft size={21} />
        </button>

        <header className="cake__header">
          <span className="cake__eyebrow">
            <Sparkles size={14} />
            Загадай желание
          </span>
          <h2 className="cake__title">
            Задуй <em>свечи</em>
          </h2>
          <p className="cake__hint">
            {complete
              ? 'Все свечи погасли. Желание уже в пути.'
              : 'Проведи по свечам пальцем или зажми левую кнопку мыши и веди курсором.'}
          </p>
        </header>

        <div
          className="cake__stage"
          onPointerDown={handlePointerDown}
          role="group"
          aria-label="Торт со свечами"
        >
          <div className="cake__glow" aria-hidden="true" />

          <div className="cake__cake">
            <div className="cake__plate" aria-hidden="true" />

            <div className="cake__tier" aria-hidden="true">
              <svg
                className="cake__web"
                viewBox="0 0 520 150"
                preserveAspectRatio="none"
                focusable="false"
              >
                <g
                  fill="none"
                  stroke="#1b1216"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.26"
                >
                  <path d="M260 66 0 8" />
                  <path d="M260 66 104 0" />
                  <path d="M260 66 208 0" />
                  <path d="M260 66 312 0" />
                  <path d="M260 66 416 0" />
                  <path d="M260 66 520 8" />
                  <path d="M260 66 520 142" />
                  <path d="M260 66 416 150" />
                  <path d="M260 66 312 150" />
                  <path d="M260 66 208 150" />
                  <path d="M260 66 104 150" />
                  <path d="M260 66 0 142" />
                  <ellipse cx="260" cy="66" rx="74" ry="40" />
                  <ellipse cx="260" cy="66" rx="146" ry="78" />
                  <ellipse cx="260" cy="66" rx="218" ry="116" />
                  <ellipse cx="260" cy="66" rx="290" ry="154" />
                </g>
              </svg>

              <span className="cake__shine" />

              <span className="cake__emblem">
                <SpiderEmblem />
              </span>

              <span className="cake__plaque">{config.name}</span>
            </div>

            <div className="cake__top" ref={topRef}>
              <div className="cake__top-web" aria-hidden="true" />

              {layout.map((position, index) => (
                <button
                  key={index}
                  ref={(element) => {
                    candleRefs.current[index] = element
                  }}
                  type="button"
                  className={[
                    'cake__candle',
                    lit[index] ? 'is-lit' : 'is-out',
                    smoking.has(index) ? 'is-smoking' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{
                    left: `${position.x}%`,
                    top: `${position.y}%`,
                    '--candle-color': CANDLE_COLORS[index % CANDLE_COLORS.length],
                    '--flame-delay': `${(index % 9) * 0.12}s`,
                    zIndex: Math.round(position.y),
                  }}
                  onClick={(event) => {
                    event.stopPropagation()
                    extinguish(index)
                  }}
                  aria-label={`Свеча ${index + 1}${lit[index] ? '' : ', погашена'}`}
                  aria-pressed={!lit[index]}
                >
                  <span className="cake__smoke" />
                  <span className="cake__flame" />
                  <span className="cake__wick" />
                  <span className="cake__stick" />
                </button>
              ))}
            </div>
          </div>

          <div className="cake__sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="cake__status" aria-live="polite">
          <div className="cake__status-row">
            <span>
              {blown} из {total} свечей
            </span>
            <span className={complete ? 'cake__status-done' : ''}>
              {complete ? 'Готово' : 'Дуй!'}
            </span>
          </div>
          <div className="cake__progress">
            <motion.span
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
        </div>

        <div className="cake__actions">
          {!complete ? (
            <GradientButton onClick={blowAll}>
              <Wind size={20} />
              Задуть все свечи
            </GradientButton>
          ) : (
            <motion.div
              className="cake__done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="cake__done-text">Желание загадано</span>
              <GradientButton onClick={onNext}>
                <Mail size={20} />
                Открыть письмо
              </GradientButton>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
