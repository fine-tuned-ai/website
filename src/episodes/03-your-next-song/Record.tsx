// The record from the video: the four kinds of AI, one inside another.
import { motion } from 'framer-motion'
import { useId } from 'react'
import { RINGS } from './content'

const INK = '#1D1B3A'
type Ring = 0 | 1 | 2 | 3
const R = [140, 107, 74, 42]
/** AI, machine learning, deep learning and generative AI, one inside another. `lit`: which rings are coloured in. */
export function RingRecord({ lit, size = 200, names = true }: { lit: readonly Ring[]; size?: number; names?: boolean }) {
  const id = useId()
  const label = lit.length ? `A record with ${lit.length} of its 4 rings coloured in: ${lit.map((i) => RINGS[i].name).join(', ')}` : 'A record with 4 empty rings'
  return (
    <svg viewBox="-146 -146 292 298" width={size} height={size * (298 / 292)} className="block shrink-0" role="img" aria-label={label}>
      <circle cy={6} r={142} fill="#0E0D22" opacity={0.25} />
      {R.map((r, i) => {
        const on = lit.includes(i as Ring)
        const band = i < 3 ? (r + R[i + 1]) / 2 : 0
        const text = i === 0 ? 26 : i === 1 ? 20 : 18
        const tr = band - text * 0.34
        return (
          <g key={r}>
            <motion.circle r={r} stroke={INK} strokeWidth={4} initial={false} animate={{ fill: on ? RINGS[i].colour : '#FFF8F0' }} transition={{ duration: 0.5, delay: 0.25 }} />
            {on && i < 3 && <circle r={band} fill="none" stroke={INK} strokeOpacity={0.14} strokeWidth={1.5} />}
            {on && names && i < 3 && (
              <>
                <circle r={band} fill="none" stroke={RINGS[i].colour} strokeWidth={4} strokeDasharray={`${band * (i === 0 ? 0.5 : 2.5)} 9999`} transform={`rotate(${i === 0 ? -104 : -162})`} />
                <path id={`${id}-${i}`} d={`M${-tr} 0A${tr} ${tr} 0 0 1 ${tr} 0`} fill="none" />
                <text fontSize={text} fontWeight={700} fill={INK} textAnchor="middle" className="font-display">
                  <textPath href={`#${id}-${i}`} startOffset="50%">
                    {RINGS[i].name}
                  </textPath>
                </text>
              </>
            )}
            {on && names && i === 3 && (
              <text fontSize={14} fontWeight={700} fill={INK} textAnchor="middle" className="font-display">
                <tspan x={0} y={-2}>
                  Generative
                </tspan>
                <tspan x={0} y={15}>
                  AI
                </tspan>
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
