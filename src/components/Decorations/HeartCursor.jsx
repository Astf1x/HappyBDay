import { useEffect, useRef } from 'react'

const COLORS = ['#5b9bd5', '#8fa8f5', '#b58fe0', '#f7a8c4', '#e6bf7a', '#9dccf6']
const MAX_HEARTS = 20
const MIN_SIZE = 16
const MAX_SIZE = 28

export default function HeartCursor() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const hearts = []
    const container = containerRef.current
    let animId

    function createHeart(x, y) {
      const el = document.createElement('span')
      el.textContent = '♥'
      el.style.cssText = `
        position:fixed; pointer-events:none; z-index:9999;
        left:${x}px; top:${y}px; font-size:${MIN_SIZE}px;
        color:${COLORS[Math.floor(Math.random() * COLORS.length)]};
        opacity:0.75; transition:none;
      `
      container.appendChild(el)
      return { el, x, y, size: MIN_SIZE, vx: (Math.random() - 0.5) * 1.5 }
    }

    let lastX = 0, lastY = 0

    function onMouseMove(e) {
      if (Math.abs(e.clientX - lastX) < 5 && Math.abs(e.clientY - lastY) < 5) return
      lastX = e.clientX
      lastY = e.clientY
      if (hearts.length >= MAX_HEARTS) {
        const old = hearts.shift()
        old.el.remove()
      }
      hearts.push(createHeart(e.clientX - MIN_SIZE / 2, e.clientY - MIN_SIZE / 2))
    }

    function animate() {
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i]
        h.y -= h.size / MIN_SIZE + 0.5
        h.x += h.vx
        if (h.size < MAX_SIZE) h.size += 0.15
        h.el.style.left = h.x + 'px'
        h.el.style.top = h.y + 'px'
        h.el.style.fontSize = h.size + 'px'
        if (h.y < -h.size) {
          h.el.remove()
          hearts.splice(i, 1)
        }
      }
      animId = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove)
    animId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animId)
      hearts.forEach(h => h.el.remove())
    }
  }, [])

  return <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }} />
}
