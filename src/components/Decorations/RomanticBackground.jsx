import './RomanticBackground.css'

const BOKEH = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 9) % 100}%`,
  top: `${(i * 53 + 13) % 100}%`,
  size: 4 + (i % 4) * 3,
  delay: `${(i % 8) * 0.7}s`,
  duration: `${7 + (i % 5) * 1.4}s`,
}))

const STARS = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 43 + 5) % 100}%`,
  top: `${(i * 29 + 11) % 100}%`,
  delay: `${(i % 10) * 0.5}s`,
  size: i % 5 === 0 ? 3 : 2,
}))

export default function RomanticBackground() {
  return (
    <div className="romantic-bg" aria-hidden="true">
      <div className="romantic-bg__base" />

      <div className="romantic-bg__blob romantic-bg__blob--1" />
      <div className="romantic-bg__blob romantic-bg__blob--2" />
      <div className="romantic-bg__blob romantic-bg__blob--3" />
      <div className="romantic-bg__blob romantic-bg__blob--4" />

      <div className="romantic-bg__cloud romantic-bg__cloud--1" />
      <div className="romantic-bg__cloud romantic-bg__cloud--2" />
      <div className="romantic-bg__cloud romantic-bg__cloud--3" />

      <div className="romantic-bg__bokeh">
        {BOKEH.map((dot, i) => (
          <span
            key={i}
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}
      </div>

      <div className="romantic-bg__stars">
        {STARS.map((star, i) => (
          <span
            key={i}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="romantic-bg__vignette" />
      <div className="romantic-bg__grain" />
    </div>
  )
}
