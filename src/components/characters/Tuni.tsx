import { motion } from 'framer-motion'
import { wavePath, waveEnd } from '../../lib/wave'

export type TuniMood = 'happy' | 'sure-wrong' | 'confused' | 'learning' | 'got-it'

const NAVY = '#1D1B3A'
const ORANGE = '#FF6B1A'
const DEPTH = '#D9530A'

/**
 * Tuni, the AI being tuned. Orange body with the logo's solid shadow, navy outline,
 * wave antenna. `tune` 0 = untrained zigzag antenna, 1 = smooth and tuned.
 */
export function Tuni({
  mood = 'happy',
  tune = 0.5,
  size = 220,
  wave = true,
  className = '',
  ground = true,
  title = 'Tuni, the AI being tuned',
}: {
  mood?: TuniMood
  tune?: number
  size?: number
  wave?: boolean
  className?: string
  ground?: boolean
  title?: string
}) {
  const mess = 1 - Math.min(1, Math.max(0, tune))
  const aw = 76
  const ah = 30
  const ant = wavePath(mess, aw, ah, 0, 60)
  const [ex, ey] = waveEnd(mess, aw, ah, 0)

  return (
    <svg viewBox="0 0 200 240" width={size} height={(size * 240) / 200} className={className} role="img" aria-label={title}>
      {ground && <ellipse cx="100" cy="228" rx="54" ry="7" fill="var(--ground, #E4E2EC)" />}

      {/* legs */}
      <rect x="73" y="180" width="21" height="36" rx="9" fill={NAVY} />
      <rect x="106" y="180" width="21" height="36" rx="9" fill={NAVY} />

      {/* arms */}
      <motion.path
        d="M50 128 C36 124 29 112 31 96"
        fill="none"
        stroke={NAVY}
        strokeWidth="6.5"
        strokeLinecap="round"
        style={{ originX: '50px', originY: '128px' }}
        animate={wave ? { rotate: [0, -14, 0, -10, 0] } : undefined}
        transition={wave ? { duration: 2.2, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' } : undefined}
      />
      <path d="M150 130 C164 134 171 148 167 162" fill="none" stroke={NAVY} strokeWidth="6.5" strokeLinecap="round" />

      {/* antenna */}
      <line x1="100" y1="80" x2="100" y2="58" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" />
      <g transform="translate(62 30)">
        <path d={ant} fill="none" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={ex} cy={ey} r="6" fill={ORANGE} stroke={NAVY} strokeWidth="2.6" />
        <circle cx={ex} cy={ey} r="2" fill={NAVY} />
      </g>

      {/* body: depth band + top face, one navy outline */}
      <rect x="44" y="78" width="112" height="112" rx="32" fill={DEPTH} stroke={NAVY} strokeWidth="5" />
      <rect x="46.5" y="80.5" width="107" height="98" rx="29.5" fill={ORANGE} />

      <Face mood={mood} />

      {mood === 'sure-wrong' && (
        <g transform="translate(150 70)">
          <rect x="0" y="0" width="26" height="26" rx="7" fill="#FF4B6E" stroke={NAVY} strokeWidth="2.5" />
          <path d="M8 8 L18 18 M18 8 L8 18" stroke={NAVY} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}
      {mood === 'got-it' && (
        <g transform="translate(150 70)">
          <rect x="0" y="0" width="26" height="26" rx="7" fill="#2CCB8A" stroke={NAVY} strokeWidth="2.5" />
          <path d="M7 13.5 L11.5 18 L19.5 8.5" fill="none" stroke={NAVY} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}

function Face({ mood }: { mood: TuniMood }) {
  const s = { fill: 'none', stroke: NAVY, strokeWidth: 4.2, strokeLinecap: 'round' as const }
  switch (mood) {
    case 'sure-wrong':
      return (
        <g>
          <path d="M76 124 Q83 118 90 124" {...s} />
          <path d="M110 124 Q117 118 124 124" {...s} />
          <path d="M86 142 Q100 154 116 140" {...s} />
        </g>
      )
    case 'confused':
      return (
        <g>
          <path d="M74 112 L89 116" {...s} />
          <path d="M112 113 L126 108" {...s} />
          <circle cx="83" cy="126" r="4.6" fill={NAVY} />
          <circle cx="118" cy="126" r="4.6" fill={NAVY} />
          <path d="M88 150 Q100 143 112 150" {...s} />
        </g>
      )
    case 'learning':
      return (
        <g>
          <ellipse cx="84" cy="124" rx="4.8" ry="6" fill={NAVY} />
          <ellipse cx="117" cy="124" rx="4.8" ry="6" fill={NAVY} />
          <ellipse cx="100" cy="147" rx="4.5" ry="5.2" fill={NAVY} />
        </g>
      )
    case 'got-it':
      return (
        <g>
          <path d="M76 126 Q83 118 90 126" {...s} />
          <path d="M110 126 Q117 118 124 126" {...s} />
          <path d="M84 140 Q100 156 116 140" {...s} />
        </g>
      )
    default:
      return (
        <g>
          <g className="tuni-blink" style={{ transformOrigin: '100px 124px' }}>
            <ellipse cx="84" cy="124" rx="5.2" ry="7" fill={NAVY} />
            <ellipse cx="117" cy="124" rx="5.2" ry="7" fill={NAVY} />
          </g>
          <path d="M88 142 Q100 152 112 142" {...s} />
        </g>
      )
  }
}
