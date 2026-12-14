export type NoiseMood = 'sneaky' | 'smug' | 'caught' | 'defeated'

const NAVY = '#1D1B3A'

/** Spiky star outline: deterministic, slightly irregular so it feels scribbly. */
function spikes(cx: number, cy: number, rIn: number, rOut: number, n: number) {
  const jitter = [1, 0.9, 1.05, 0.94, 1.02, 0.88, 1.06, 0.95, 1, 0.92, 1.04]
  let d = ''
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2
    const r = i % 2 === 0 ? rOut * jitter[(i / 2) % jitter.length] : rIn
    const x = cx + Math.cos(a) * r
    const y = cy + Math.sin(a) * r
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `
  }
  return d + 'Z'
}

/**
 * Noise, the troublemaker: bad data, bias, tricks. Sly, never scary,
 * and always caught by the end.
 */
export function Noise({ mood = 'sneaky', size = 200, className = '', ground = true }: { mood?: NoiseMood; size?: number; className?: string; ground?: boolean }) {
  const flat = mood === 'defeated'
  const body = spikes(100, 112, 50, 68, 18)
  const white = { fill: 'none', stroke: '#fff', strokeWidth: 4.2, strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 200 240" width={size} height={(size * 240) / 200} className={className} role="img" aria-label={`Noise, the troublemaker, looking ${mood}`}>
      {ground && <ellipse cx="100" cy="226" rx={flat ? 62 : 48} ry="7" fill="var(--ground, #E4E2EC)" />}
      <g transform={flat ? 'translate(0 224) scale(1 0.42) translate(0 -224)' : undefined}>
        {!flat && (
          <g stroke={NAVY} strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M88 172 L84 214 L74 216" />
            <path d="M112 172 L116 214 L126 216" />
          </g>
        )}
        <path d={body} fill={NAVY} stroke="var(--noise-rim, #1D1B3A)" strokeWidth="3" strokeLinejoin="round" />
        {/* scribble marks */}
        <path d="M66 92 l7 -8 l7 8 l7 -8" fill="none" stroke="#5D5A78" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M116 138 l7 -8 l7 8 l7 -8" fill="none" stroke="#5D5A78" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {mood === 'sneaky' && (
        <g>
          <rect x="70" y="103" width="26" height="10" rx="5" fill="#fff" />
          <rect x="106" y="101" width="26" height="10" rx="5" fill="#fff" />
          <circle cx="90" cy="108" r="3.6" fill={NAVY} />
          <circle cx="126" cy="106" r="3.6" fill={NAVY} />
          <path d="M80 128 Q102 142 122 124" {...white} />
        </g>
      )}
      {mood === 'smug' && (
        <g>
          <path d="M72 108 Q81 101 90 108" {...white} />
          <path d="M110 106 Q119 99 128 106" {...white} />
          <path d="M78 124 Q100 144 124 122" {...white} />
        </g>
      )}
      {mood === 'caught' && (
        <g>
          <circle cx="84" cy="106" r="9" fill="#fff" />
          <circle cx="118" cy="104" r="9" fill="#fff" />
          <circle cx="85" cy="107" r="4" fill={NAVY} />
          <circle cx="119" cy="105" r="4" fill={NAVY} />
          <path d="M92 132 L112 128" {...white} />
        </g>
      )}
      {mood === 'defeated' && (
        <g>
          <path d="M80 172 L92 174" {...white} />
          <path d="M108 174 L120 172" {...white} />
          <path d="M92 186 Q100 181 108 186" {...white} />
        </g>
      )}
    </svg>
  )
}
