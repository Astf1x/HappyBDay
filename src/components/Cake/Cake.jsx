import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Sparkles, Wind } from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import { celebrate } from '../../utils/celebrate'
import cakeBg from './cake_bg.png'
import './Cake.css'

// Координаты фитильков на картинке cake_bg.png в процентах от её размера.
// Сняты попиксельно с исходника (1379 × 768), поэтому огоньки садятся
// ровно на свечи при любом масштабе картинки.
const CANDLE_POINTS = [
  { x: 50.38, y: 46.24 },
  { x: 48.03, y: 47.11 },
  { x: 52.66, y: 48.12 },
  { x: 45.42, y: 48.88 },
  { x: 55.95, y: 50.34 },
  { x: 48.54, y: 50.39 },
  { x: 42.62, y: 51.12 },
  { x: 50.36, y: 52.21 },
  { x: 46.0, y: 52.6 },
  { x: 59.25, y: 52.7 },
  { x: 53.96, y: 52.99 },
  { x: 39.79, y: 53.03 },
  { x: 57.86, y: 54.82 },
  { x: 43.1, y: 55.34 },
  { x: 50.86, y: 55.34 },
  { x: 55.36, y: 56.78 },
  { x: 47.01, y: 57.97 },
  { x: 52.81, y: 58.62 },
  { x: 50.07, y: 60.04 },
]

export default function Cake({ onBack, onNext }) {
  const total = Math.max(
    1,
    Math.min(config.cake?.candles ?? 19, CANDLE_POINTS.length),
  )
  const layout = useMemo(() => CANDLE_POINTS.slice(0, total), [total])

  const [lit, setLit] = useState(() => Array(total).fill(true))
  const [smoking, setSmoking] = useState(() => new Set())
  const [complete, setComplete] = useState(false)
  const [dragging, setDragging] = useState(false)

  const litRef = useRef(lit)
  const finishedRef = useRef(false)
  const photoRef = useRef(null)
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
      const photo = photoRef.current
      if (!photo) return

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

      const photoRect = photo.getBoundingClientRect()
      const threshold = Math.max(26, photoRect.width * 0.05)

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

          <div className="cake__scene">
            <div className="cake__photo" ref={photoRef}>
              <img
                className="cake__photo-img"
                src={cakeBg}
                alt=""
                draggable={false}
              />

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
                    '--flame-delay': `${(index % 9) * 0.12}s`,
                    zIndex: Math.round(position.y * 10),
                  }}
                  onClick={(event) => {
                    // Указатель уже обработан на сцене (blowAt). Здесь только
                    // клавиатура и скринридеры — у них click идёт с detail 0.
                    if (event.detail === 0) extinguish(index)
                  }}
                  aria-label={`Свеча ${index + 1}${lit[index] ? '' : ', погашена'}`}
                  aria-pressed={!lit[index]}
                >
                  <span className="cake__smoke" />
                  <span className="cake__flame" />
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
