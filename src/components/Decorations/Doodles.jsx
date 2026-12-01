// Небольшие рисованные SVG-заметки вместо стандартных эмодзи.
// Один стиль штриха, одна палитра — чтобы декор выглядел частью открытки.

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

function Svg({ size = 28, className = '', children }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={`doodle ${className}`.trim()}
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function SparkleDoodle({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path
        {...baseProps}
        d="M16 4.2c.6 5.8 2.6 9 11.8 11.8C18.6 18.8 16.6 22 16 27.8 15.4 22 13.4 18.8 4.2 16 13.4 13.2 15.4 10 16 4.2Z"
      />
      <path
        {...baseProps}
        strokeWidth="1.2"
        opacity="0.55"
        d="M24.5 5.4c.2 1.5.8 2.4 3.1 3.1-2.3.7-2.9 1.6-3.1 3.1-.2-1.5-.8-2.4-3.1-3.1 2.3-.7 2.9-1.6 3.1-3.1Z"
      />
    </Svg>
  )
}

export function HeartDoodle({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path
        {...baseProps}
        d="M16 27.2S4.8 20.4 4.8 12.7c0-4.2 3.1-7.1 6.7-7.1 2.2 0 3.8 1.1 4.5 2.7.7-1.6 2.3-2.7 4.5-2.7 3.6 0 6.7 2.9 6.7 7.1C27.2 20.4 16 27.2 16 27.2Z"
      />
      <path
        {...baseProps}
        strokeWidth="1.1"
        opacity="0.45"
        d="M9.6 11.4c0-1.8 1.3-3.1 2.9-3.4"
      />
    </Svg>
  )
}

export function FlowerDoodle({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <g {...baseProps}>
        <g>
          <ellipse cx="16" cy="8.6" rx="3.2" ry="4.5" />
          <ellipse cx="16" cy="23.4" rx="3.2" ry="4.5" />
          <ellipse cx="8.6" cy="16" rx="4.5" ry="3.2" />
          <ellipse cx="23.4" cy="16" rx="4.5" ry="3.2" />
        </g>
        <circle cx="16" cy="16" r="3" />
        <path d="M16 20.5v6.4" opacity="0.5" strokeWidth="1.2" />
        <path d="M16 24.2c-2.1-.1-3.5-.9-4.4-2.4" opacity="0.5" strokeWidth="1.2" />
      </g>
    </Svg>
  )
}

export function PlaneDoodle({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path
        {...baseProps}
        d="M27.4 5.2 4.9 14.3c-.9.4-.9 1.6.1 1.9l7.4 2.4 2.5 7.7c.3.9 1.5.9 1.9 0l9.1-20.2c.3-.8-.6-1.3-1.5-.9Z"
      />
      <path {...baseProps} strokeWidth="1.2" opacity="0.6" d="m12.4 18.6 14-12.4M12.4 18.6l2.5 7.7" />
      <path
        {...baseProps}
        strokeWidth="1.2"
        opacity="0.4"
        strokeDasharray="2 3"
        d="M4.2 19.8c-1.3.8-2 2-2.2 3.5"
      />
    </Svg>
  )
}

export function CloudDoodle({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path
        {...baseProps}
        d="M9.4 24.5h13.2a5.1 5.1 0 0 0 .5-10.2 7.4 7.4 0 0 0-13.9-1.1A5.8 5.8 0 0 0 9.4 24.5Z"
      />
      <path {...baseProps} strokeWidth="1.1" opacity="0.4" d="M13 16.6c.9-1.4 2.2-2 4-2" />
    </Svg>
  )
}

export const DOODLES = {
  sparkle: SparkleDoodle,
  heart: HeartDoodle,
  flower: FlowerDoodle,
  plane: PlaneDoodle,
  cloud: CloudDoodle,
}

export function Doodle({ name, ...props }) {
  const Component = DOODLES[name] ?? SparkleDoodle
  return <Component {...props} />
}
