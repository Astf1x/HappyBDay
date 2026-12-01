import { useState, useEffect, useRef } from 'react'

export function useTypewriter(text, speed = 50, startDelay = 0, enabled = true) {
  const [displayed, setDisplayed] = useState('')
  const [isDone, setIsDone] = useState(false)
  const indexRef = useRef(0)

  useEffect(() => {
    if (!enabled) return

    setDisplayed('')
    setIsDone(false)
    indexRef.current = 0
    let intervalId

    const delayTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        if (indexRef.current < text.length) {
          setDisplayed(text.slice(0, indexRef.current + 1))
          indexRef.current++
        } else {
          setIsDone(true)
          clearInterval(intervalId)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(delayTimer)
      if (intervalId) clearInterval(intervalId)
    }
  }, [text, speed, startDelay, enabled])

  return { displayed, isDone }
}
