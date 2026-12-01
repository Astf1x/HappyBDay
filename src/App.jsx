import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Landing from './components/Landing/Landing'
import Card from './components/Card/Card'
import Cake from './components/Cake/Cake'
import Letter from './components/Letter/Letter'
import Gallery from './components/Gallery/Gallery'
import Final from './components/Final/Final'
import HeartCursor from './components/Decorations/HeartCursor'
import FloatingIcons from './components/Decorations/FloatingIcons'
import RomanticBackground from './components/Decorations/RomanticBackground'
import MusicPlayer from './components/MusicPlayer/MusicPlayer'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { config } from './config'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const player = useAudioPlayer(config.music.src)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  const openCard = () => {
    setScreen('card')
    // Браузеры разрешают запуск звука в ответ на действие пользователя.
    player.play()
  }

  return (
    <>
      <RomanticBackground />
      <HeartCursor />
      <FloatingIcons />

      <audio
        ref={player.audioRef}
        src={config.music.src}
        loop
        preload="none"
        aria-hidden="true"
      />

      <main className="app-main">
        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <Landing key="landing" onOpen={openCard} />
          )}

          {screen === 'card' && (
            <Card
              key="card"
              onBack={() => setScreen('landing')}
              onNext={() => setScreen('cake')}
            />
          )}

          {screen === 'cake' && (
            <Cake
              key="cake"
              onBack={() => setScreen('card')}
              onNext={() => setScreen('letter')}
            />
          )}

          {screen === 'letter' && (
            <Letter
              key="letter"
              onBack={() => setScreen('cake')}
              onNext={() => setScreen('gallery')}
            />
          )}

          {screen === 'gallery' && (
            <Gallery
              key="gallery"
              onBack={() => setScreen('letter')}
              onNext={() => setScreen('final')}
            />
          )}

          {screen === 'final' && (
            <Final
              key="final"
              onBack={() => setScreen('gallery')}
              onRestart={() => setScreen('landing')}
            />
          )}
        </AnimatePresence>
      </main>

      <MusicPlayer
        player={player}
        title={config.music.title}
        artist={config.music.artist}
      />
    </>
  )
}
