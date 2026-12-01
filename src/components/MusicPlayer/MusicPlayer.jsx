import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Music2, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react'
import './MusicPlayer.css'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export default function MusicPlayer({ player, title, artist }) {
  const [expanded, setExpanded] = useState(false)
  const [autoPreview, setAutoPreview] = useState(true)
  const [volumeExpanded, setVolumeExpanded] = useState(false)
  const volumeId = useId()
  const volumeButtonRef = useRef(null)

  useEffect(() => {
    if (!player.isPlaying || !autoPreview) return

    // Автосворачивание действует только до первого взаимодействия с плеером.
    setExpanded(true)
    const timer = setTimeout(() => {
      setExpanded(false)
      setAutoPreview(false)
    }, 3500)
    return () => clearTimeout(timer)
  }, [autoPreview, player.isPlaying])

  if (player.error && !import.meta.env.DEV) return null

  const percent = player.duration
    ? Math.min(100, (player.currentTime / player.duration) * 100)
    : 0

  const volume = player.muted ? 0 : player.volume
  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2

  if (!expanded) {
    return (
      <motion.button
        type="button"
        className={`music-orb ${player.isPlaying ? 'is-playing' : ''}`}
        onClick={() => {
          setExpanded(true)
          setAutoPreview(false)
        }}
        aria-label="Открыть музыкальный плеер"
        title={`${title} — ${artist}`}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.7, type: 'spring', stiffness: 200, damping: 18 }}
      >
        <Music2 size={20} />
        {player.isPlaying && (
          <span className="music-orb__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </motion.button>
    )
  }

  return (
    <motion.div
      className="music-player"
      role="region"
      aria-label="Музыкальный плеер"
      onFocus={() => setAutoPreview(false)}
      onPointerDown={() => setAutoPreview(false)}
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div
        className={`music-player__art ${player.isPlaying ? 'is-playing' : ''}`}
        aria-hidden="true"
      >
        {player.isPlaying ? (
          <span className="music-player__bars">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <Music2 size={20} />
        )}
      </div>

      <div className="music-player__body">
        <div className="music-player__top">
          <div className="music-player__info">
            <strong>{title}</strong>
            <span>{artist}</span>
          </div>

          <button
            type="button"
            className="music-player__collapse"
            onClick={() => {
              setExpanded(false)
              setAutoPreview(false)
              setVolumeExpanded(false)
            }}
            aria-label="Свернуть плеер"
            title="Свернуть"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {player.error ? (
          <p className="music-player__error">
            Файл трека не найден. Положи MP3 в{' '}
            <code>public/music/ocean-eyes.mp3</code>.
          </p>
        ) : (
          <>
            <input
              className="music-player__progress"
              type="range"
              min="0"
              max={player.duration || 0}
              step="0.1"
              value={Math.min(player.currentTime, player.duration || 0)}
              onChange={(event) => player.seek(event.target.value)}
              style={{ '--progress': `${percent}%` }}
              aria-label="Позиция трека"
              disabled={!player.duration}
            />

            <div className="music-player__bottom">
              <span className="music-player__time">
                {formatTime(player.currentTime)}
              </span>

              <div className="music-player__controls">
                <button
                  type="button"
                  className="music-player__play"
                  onClick={player.toggle}
                  aria-label={player.isPlaying ? 'Пауза' : 'Играть'}
                >
                  {player.isPlaying ? (
                    <Pause size={15} fill="currentColor" />
                  ) : (
                    <Play size={15} fill="currentColor" />
                  )}
                </button>

                <div
                  className="music-player__volume"
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape' || !volumeExpanded) return
                    event.stopPropagation()
                    setVolumeExpanded(false)
                    volumeButtonRef.current?.focus()
                  }}
                >
                  <button
                    ref={volumeButtonRef}
                    type="button"
                    className="music-player__volume-button"
                    onClick={() => {
                      setAutoPreview(false)
                      setVolumeExpanded((open) => !open)
                    }}
                    aria-label="Настройки громкости"
                    aria-expanded={volumeExpanded}
                    aria-controls={volumeId}
                    title="Громкость"
                  >
                    <VolumeIcon size={16} />
                  </button>

                  <div
                    id={volumeId}
                    className={`music-player__volume-panel ${volumeExpanded ? 'is-open' : ''}`}
                  >
                    <input
                      className="music-player__volume-slider"
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={(event) => player.setVolume(event.target.value)}
                      style={{ '--volume': `${Math.round(volume * 100)}%` }}
                      aria-label="Громкость"
                      aria-valuetext={`${Math.round(volume * 100)}%`}
                      tabIndex={volumeExpanded ? 0 : -1}
                    />
                    <button
                      type="button"
                      className="music-player__mute"
                      onClick={player.toggleMute}
                      aria-label="Без звука"
                      aria-pressed={player.muted}
                      tabIndex={volumeExpanded ? 0 : -1}
                    >
                      <VolumeX size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <span className="music-player__time">
                {formatTime(player.duration)}
              </span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}
