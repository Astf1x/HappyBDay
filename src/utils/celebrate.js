import confetti from 'canvas-confetti'

export const CONFETTI_COLORS = [
  '#5b9bd5',
  '#8fa8f5',
  '#b58fe0',
  '#f7a8c4',
  '#e6bf7a',
  '#ffffff',
]

let HEART_SHAPES = []
let resetTimer = null

try {
  HEART_SHAPES = ['#f7a8c4', '#5b9bd5', '#8fa8f5', '#e6bf7a'].map((color) =>
    confetti.shapeFromText({
      text: '♥',
      scalar: 2.2,
      color,
      fontFamily: '"Times New Roman", Georgia, serif',
    }),
  )
} catch {
  // Если браузер не поддерживает OffscreenCanvas, останется обычное конфетти.
  HEART_SHAPES = []
}

function motionAllowed() {
  if (typeof window === 'undefined') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function celebrate({ hearts = false, duration = 1800 } = {}) {
  if (!motionAllowed()) return

  const shapes = hearts && HEART_SHAPES.length ? HEART_SHAPES : undefined
  const scalar = hearts && HEART_SHAPES.length ? 1.6 : 1
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 62,
      origin: { x: 0, y: 0.65 },
      colors: CONFETTI_COLORS,
      shapes,
      scalar,
      disableForReducedMotion: true,
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 62,
      origin: { x: 1, y: 0.65 },
      colors: CONFETTI_COLORS,
      shapes,
      scalar,
      disableForReducedMotion: true,
    })

    if (Date.now() < end) requestAnimationFrame(frame)
  }

  confetti({
    particleCount: 90,
    spread: 105,
    startVelocity: 38,
    origin: { y: 0.62 },
    colors: CONFETTI_COLORS,
    shapes,
    scalar,
    disableForReducedMotion: true,
  })

  frame()

  // Страховка: даже если анимация в фоновой вкладке «замёрзла»,
  // через несколько секунд полностью очищаем canvas.
  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    confetti.reset()
    resetTimer = null
  }, duration + 6000)
}
