// The drawn things: a handwritten number, the envelope it is on, and the small card used in lists.
// Paper stays paper-coloured in both themes, like a real envelope, so the pen always reads.
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { icons } from '../../activity-kit'
import type { Digit, Part } from './digits'

const PEN = '#2B3A74'
const PAPERS = ['#F6E3C2', '#FBFAF7', '#D6E2EE', '#E2DFE6']
const STAMPS = ['#4E6A8A', '#6F7D4C', '#8E2F3F', '#5F8A8B', '#8C4D76']

/** Pen strokes in a 100 x 140 box. The parts in `lit` get a highlighter behind them. */
export function Strokes({ d, lit = [], pen = PEN, width = 9 }: { d: Digit; lit?: readonly Part[]; pen?: string; width?: number }) {
  const parts = Object.entries(d.parts) as [Part, string][]
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {parts.map(([p, path]) =>
        lit.includes(p) ? <motion.path key={`lit-${p}`} d={path} stroke="#FF9A5C" strokeWidth={24} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} /> : null,
      )}
      {parts.map(([p, path]) => (
        <path key={p} d={path} stroke={pen} strokeWidth={width} />
      ))}
    </g>
  )
}

/** One envelope, its number written big. `children` sit on top at the bottom right (the machine's stamp). */
export function Envelope({ d, looks, seed = 0, lit, children }: { d: Digit; looks: string; seed?: number; lit?: readonly Part[]; children?: ReactNode }) {
  return (
    <div className="relative">
      <svg viewBox="0 0 320 206" className="block w-full" role="img" aria-label={`An envelope with a handwritten number. ${looks}.`}>
        <rect x={2} y={8} width={316} height={196} rx={12} fill="rgba(14,13,34,0.28)" />
        <rect x={2} y={2} width={316} height={196} rx={12} fill={PAPERS[seed % PAPERS.length]} stroke="#28221F" strokeWidth={3.5} />
        <path d="M8 192 L112 104 M312 192 L208 104" stroke="rgba(40,34,31,0.09)" strokeWidth={3} />
        <rect x={262} y={16} width={40} height={48} fill={STAMPS[(seed * 3) % STAMPS.length]} stroke="#28221F" strokeWidth={2.4} strokeDasharray="4 2.6" />
        <circle cx={282} cy={40} r={10} fill="#FFF4EA" opacity={0.85} />
        <path d="M212 24 q9 7 18 0 t18 0 M212 38 q9 7 18 0 t18 0 M212 52 q9 7 18 0 t18 0" fill="none" stroke="#5E6472" strokeWidth={2.4} opacity={0.55} />
        <path
          d="M186 92 q8 -14 14 0 t14 0 t14 0 q10 -16 16 0 t14 0 t16 0 M186 116 q6 -14 14 0 t14 0 q8 -12 16 0 t16 0"
          fill="none"
          stroke={PEN}
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.45}
        />
        <g transform="translate(42 21) scale(1.15)">
          <Strokes d={d} lit={lit} />
        </g>
      </svg>
      {children && <div className="absolute right-[4%] bottom-[9%]">{children}</div>}
    </div>
  )
}

/** A small card with one number: blank until sorted, then with a tick or a cross on its corner. */
export function Mini({ d, right, blank, now }: { d: Digit; right?: boolean; blank?: boolean; now?: boolean }) {
  return (
    <span className="relative block">
      <svg viewBox="0 0 100 120" className="block w-full" aria-hidden>
        {blank ? (
          <rect x={3} y={3} width={94} height={112} rx={14} fill="none" stroke={now ? '#FF6B1A' : 'var(--ak-card-line)'} strokeWidth={now ? 7 : 4} strokeDasharray={now ? undefined : '9 8'} />
        ) : (
          <>
            <rect x={3} y={8} width={94} height={110} rx={14} fill="rgba(14,13,34,0.22)" />
            <rect x={3} y={3} width={94} height={110} rx={14} fill="#FBFAF7" stroke={right === false ? '#D72F53' : '#D8C9B4'} strokeWidth={right === false ? 7 : 3} />
            <g transform="translate(20 14) scale(0.62)">
              <Strokes d={d} width={11} />
            </g>
          </>
        )}
      </svg>
      {!blank && right !== undefined && (
        <motion.span
          aria-hidden
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 16 }}
          className={`absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full text-white ${right ? 'bg-verdict-right' : 'bg-verdict-wrong'}`}
        >
          {right ? <icons.IconCheck size={11} /> : <icons.IconCross size={10} />}
        </motion.span>
      )}
    </span>
  )
}

/** One number on its own card, big enough to see the highlighted parts. */
export function NumberCard({ d, lit }: { d: Digit; lit?: readonly Part[] }) {
  return (
    <svg viewBox="0 0 124 160" className="block w-full" aria-hidden>
      <rect x={3} y={9} width={118} height={148} rx={16} fill="rgba(14,13,34,0.22)" />
      <rect x={3} y={3} width={118} height={148} rx={16} fill="#FBFAF7" stroke="#D8C9B4" strokeWidth={3} />
      <g transform="translate(15 12) scale(0.93)">
        <Strokes d={d} lit={lit} />
      </g>
    </svg>
  )
}
