import { useEffect, useRef } from 'react'
import './HeartCursor.css'

const COLORS = ['#5b9bd5', '#8fa8f5', '#b58fe0', '#f7a8c4', '#e6bf7a', '#9dccf6']
const MAX_HEARTS = 14
const MIN_DISTANCE = 28

export default function HeartCursor() {
  const containerRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduceMotion) return

    const container = containerRef.current
    if (!container) return

    const active = []
    let lastX = -1000
    let lastY = -1000

    function spawnHeart(x, y) {
      const size = 11 + Math.random() * 9
      const heart = document.createElement('span')
      heart.className = 'cursor-heart'
      heart.textContent = '♥'
      heart.style.left = `${x}px`
      heart.style.top = `${y}px`
      heart.style.setProperty('--heart-size', `${size.toFixed(1)}px`)
      heart.style.setProperty('--heart-color', COLORS[Math.floor(Math.random() * COLORS.length)])
      heart.style.setProperty('--heart-drift', `${((Math.random() - 0.5) * 48).toFixed(1)}px`)

      heart.addEventListener(
        'animationend',
        () => {
          heart.remove()
          const index = active.indexOf(heart)
          if (index !== -1) active.splice(index, 1)
        },
        { once: true },
      )

      container.appendChild(heart)
      active.push(heart)

      if (active.length > MAX_HEARTS) {
        active.shift()?.remove()
      }
    }

    function handleMove(event) {
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY
      if (dx * dx + dy * dy < MIN_DISTANCE * MIN_DISTANCE) return

      lastX = event.clientX
      lastY = event.clientY
      spawnHeart(event.clientX, event.clientY)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handleMove)
      active.forEach((heart) => heart.remove())
      active.length = 0
    }
  }, [])

  return <div ref={containerRef} className="cursor-hearts" aria-hidden="true" />
}
