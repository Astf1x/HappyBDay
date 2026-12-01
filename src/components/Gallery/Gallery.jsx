import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import {
  ArrowLeft,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  X,
} from 'lucide-react'
import { config } from '../../config'
import GradientButton from '../UI/GradientButton'
import './Gallery.css'

const INITIAL_ROTATE_X = 2
const INITIAL_ROTATE_Y = -3
const MAX_TILT = 13
const TOUCH_TILT = 9
const SWIPE_THRESHOLD = 48
const GLARE_STEP = 0.012

function Lightbox({ photos, index, sharedIndex, onClose, onPrev, onNext }) {
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(INITIAL_ROTATE_X, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(INITIAL_ROTATE_Y, { stiffness: 150, damping: 20 })
  const glareRef = useRef(null)
  const glarePos = useRef({ x: -1, y: -1 })
  const closeRef = useRef(null)
  const pointerRef = useRef({
    down: false,
    type: '',
    startX: 0,
    startY: 0,
  })

  const photo = photos[index]
  const isShared = sharedIndex === index

  const resetTilt = useCallback(() => {
    rotateX.set(INITIAL_ROTATE_X)
    rotateY.set(INITIAL_ROTATE_Y)
    glarePos.current = { x: -1, y: -1 }
    if (glareRef.current) {
      glareRef.current.style.background = 'transparent'
    }
  }, [rotateX, rotateY])

  const updateTilt = useCallback(
    (clientX, clientY, maxTilt, target) => {
      if (reduceMotion || maxTilt === 0 || !target) return
      const rect = target.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height))
      const nx = px * 2 - 1
      const ny = py * 2 - 1

      rotateY.set(-nx * maxTilt)
      rotateX.set(ny * maxTilt)

      if (glareRef.current) {
        const last = glarePos.current
        // Не перестраиваем градиент на каждый пиксель движения —
        // это лишний style-recalc при быстром движении курсора.
        if (
          Math.abs(px - last.x) < GLARE_STEP &&
          Math.abs(py - last.y) < GLARE_STEP
        ) {
          return
        }
        glarePos.current = { x: px, y: py }
        glareRef.current.style.background = `radial-gradient(
          circle at ${px * 100}% ${py * 100}%,
          rgba(255, 255, 255, 0.28) 0%,
          rgba(255, 255, 255, 0.09) 40%,
          transparent 70%
        )`
      }
    },
    [reduceMotion, rotateX, rotateY],
  )

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, onNext, onPrev])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    resetTilt()
  }, [index, resetTilt])

  useEffect(() => {
    const neighbors = [index - 1, index + 1]
    neighbors.forEach((neighbor) => {
      const target = photos[(neighbor + photos.length) % photos.length]
      if (!target) return
      const image = new Image()
      image.src = target.src
    })
  }, [index, photos])

  const handlePointerDown = (event) => {
    pointerRef.current = {
      down: true,
      type: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
    }
    event.currentTarget.setPointerCapture?.(event.pointerId)
    if (event.pointerType === 'touch') {
      updateTilt(event.clientX, event.clientY, TOUCH_TILT, event.currentTarget)
    }
  }

  const handlePointerMove = (event) => {
    if (event.pointerType === 'mouse') {
      updateTilt(event.clientX, event.clientY, MAX_TILT, event.currentTarget)
      return
    }

    if (pointerRef.current.down) {
      updateTilt(event.clientX, event.clientY, TOUCH_TILT, event.currentTarget)
    }
  }

  const handlePointerUp = (event) => {
    const pointer = pointerRef.current
    if (!pointer.down) return

    const dx = event.clientX - pointer.startX
    const dy = event.clientY - pointer.startY

    pointerRef.current.down = false

    if (
      pointer.type === 'touch' &&
      Math.abs(dx) > SWIPE_THRESHOLD &&
      Math.abs(dx) > Math.abs(dy) * 1.4
    ) {
      if (dx < 0) onNext()
      else onPrev()
    }

    resetTilt()
  }

  const handlePointerCancel = () => {
    pointerRef.current.down = false
    resetTilt()
  }

  return (
    <motion.div
      className="lightbox-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр фотографии"
    >
      <button
        ref={closeRef}
        className="lightbox__close"
        onClick={onClose}
        aria-label="Закрыть"
      >
        <X size={22} />
      </button>

      <button
        className="lightbox__nav lightbox__nav--prev"
        onClick={(event) => {
          event.stopPropagation()
          onPrev()
        }}
        aria-label="Предыдущее фото"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        className="lightbox__nav lightbox__nav--next"
        onClick={(event) => {
          event.stopPropagation()
          onNext()
        }}
        aria-label="Следующее фото"
      >
        <ChevronRight size={28} />
      </button>

      <div
        className="lightbox__perspective"
        onClick={(event) => event.stopPropagation()}
      >
        <motion.div
          className="lightbox__card"
          layoutId={isShared ? `photo-${index}` : undefined}
          initial={isShared ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX, rotateY }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={() => {
            if (!pointerRef.current.down) resetTilt()
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={photo.src}
              className="lightbox__image"
              src={photo.src}
              alt={photo.caption || `Фото ${index + 1}`}
              draggable={false}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.22 }}
            />
          </AnimatePresence>
          <div className="lightbox__glare" ref={glareRef} />
        </motion.div>
      </div>

      <div
        className="lightbox__meta"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="lightbox__meta-nav"
          onClick={onPrev}
          aria-label="Предыдущее фото"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="lightbox__meta-center" aria-live="polite">
          <span className="lightbox__counter">
            {index + 1} / {photos.length}
          </span>
          {photo.caption && (
            <p className="lightbox__caption">{photo.caption}</p>
          )}
        </div>

        <button
          className="lightbox__meta-nav"
          onClick={onNext}
          aria-label="Следующее фото"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  )
}

export default function Gallery({ onBack, onNext }) {
  const photos = config.photos
  const reduceMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [sharedIndex, setSharedIndex] = useState(null)

  const openPhoto = useCallback((index) => {
    setSharedIndex(index)
    setSelectedIndex(index)
  }, [])

  const closePhoto = useCallback(() => {
    setSelectedIndex(null)
    setSharedIndex(null)
  }, [])

  const goPrev = useCallback(() => {
    if (!photos.length) return
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length,
    )
  }, [photos.length])

  const goNext = useCallback(() => {
    if (!photos.length) return
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % photos.length,
    )
  }, [photos.length])

  return (
    <motion.div
      className="gallery-screen"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <button className="gallery__back" onClick={onBack} aria-label="Назад">
        <ArrowLeft size={20} />
      </button>

      <header className="gallery__header">
        <span className="gallery__eyebrow">
          <Camera size={14} />
          Твои моменты
        </span>
        <h1 className="gallery__title gradient-text">Твои воспоминания</h1>
        <p className="gallery__subtitle">
          Самые тёплые кадры. Нажми на любой, чтобы рассмотреть поближе.
        </p>
      </header>

      {photos.length > 0 ? (
        <div className="gallery__grid">
          {photos.map((photo, index) => (
            <motion.button
              key={`${photo.src}-${index}`}
              type="button"
              className="gallery__item"
              layoutId={
                selectedIndex === index ? undefined : `photo-${index}`
              }
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.4,
                ease: 'easeOut',
                delay: Math.min(index * 0.06, 0.45),
              }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={{ scale: 0.975 }}
              onClick={() => openPhoto(index)}
              aria-label={photo.caption || `Открыть фото ${index + 1}`}
            >
              <img
                src={photo.src}
                alt={photo.caption || `Фото ${index + 1}`}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="gallery__empty">
          <Camera size={28} />
          <p>Фото скоро появятся…</p>
        </div>
      )}

      <div className="gallery__footer">
        <GradientButton onClick={onNext}>
          <Heart size={19} />
          Дальше
        </GradientButton>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <Lightbox
            photos={photos}
            index={selectedIndex}
            sharedIndex={sharedIndex}
            onClose={closePhoto}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
