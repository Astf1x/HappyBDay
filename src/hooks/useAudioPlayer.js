import { useCallback, useEffect, useRef, useState } from 'react'

const DEFAULT_VOLUME = 0.3
const VOLUME_SCALE = 0.1

export function useAudioPlayer(src) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = DEFAULT_VOLUME * VOLUME_SCALE

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0)
    const onDuration = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration)
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => setIsPlaying(false)
    const onError = () => setError(true)
    const onCanPlay = () => setError(false)

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onDuration)
    audio.addEventListener('durationchange', onDuration)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)
    audio.addEventListener('canplay', onCanPlay)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onDuration)
      audio.removeEventListener('durationchange', onDuration)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('canplay', onCanPlay)
    }
  }, [src])

  useEffect(() => {
    setIsPlaying(false)
    setDuration(0)
    setCurrentTime(0)
    setVolumeState(DEFAULT_VOLUME)
    setError(false)
  }, [src])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return false

    try {
      if (audio.readyState === 0) audio.load()
      await audio.play()
      return true
    } catch {
      return false
    }
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      play()
    } else {
      audio.pause()
    }
  }, [play])

  const seek = useCallback((value) => {
    const audio = audioRef.current
    if (!audio) return
    const nextTime = Number(value)
    if (!Number.isFinite(nextTime)) return
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }, [])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    const nextMuted = !audio.muted
    audio.muted = nextMuted
    setMuted(nextMuted)

    // При снятии mute восстанавливаем ненулевую громкость.
    if (!nextMuted && audio.volume === 0) {
      audio.volume = DEFAULT_VOLUME * VOLUME_SCALE
      setVolumeState(DEFAULT_VOLUME)
    }
  }, [])

  const setVolume = useCallback((value) => {
    const next = Math.min(1, Math.max(0, Number(value)))
    if (!Number.isFinite(next)) return

    setVolumeState(next)

    const audio = audioRef.current
    if (!audio) return

    audio.volume = next * VOLUME_SCALE

    if (next > 0 && audio.muted) {
      audio.muted = false
      setMuted(false)
    }
  }, [])

  return {
    audioRef,
    isPlaying,
    duration,
    currentTime,
    volume,
    muted,
    error,
    play,
    pause,
    toggle,
    seek,
    toggleMute,
    setVolume,
  }
}
