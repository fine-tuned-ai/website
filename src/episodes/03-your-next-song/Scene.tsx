// One small drawing for each job. Once an app has run, `ran` changes what is in it.
import type { ReactNode } from 'react'
import type { JobId, KindId } from './content'

const INK = '#1D1B3A'
const L = { stroke: INK, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
type Ran = KindId | ''

/** The cat from the doorstep, asleep in a curl with its legs tucked in. */
const CurledCat = () => (
  <g>
    <path {...L} fill="#F2A65A" d="M126 154C122 116 150 106 174 108C204 110 216 132 210 154Z" />
    <path d="M172 110V122M186 113L183 125M199 121L193 131" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
    <path {...L} fill="#F2A65A" d="M208 142C222 152 212 164 192 160C178 157 166 158 158 156C166 148 184 150 196 150C202 150 202 144 208 142Z" />
    <path {...L} fill="#F2A65A" d="M106 124L108 100L124 112H138L154 100L156 124C160 146 148 157 131 157C114 157 102 146 106 124Z" />
    <path d="M114 133Q119 138 124 133M138 133Q143 138 148 133M131 141V144M131 144Q127 149 123 146M131 144Q135 149 139 146" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
    <path d="M128 139H134L131 142Z" fill={INK} />
    <path d="M104 140L94 138M105 146L96 148" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
  </g>
)
const SittingCat = () => (
  <g>
    <path {...L} fill="#9D86FF" d="M-18 30C-22 6 -12 -2 0 -2C12 -2 22 6 18 30Z" />
    <path {...L} fill="#9D86FF" d="M-15 -4V-26L-6 -18H6L15 -26V-4C15 8 -15 8 -15 -4Z" />
    <circle cx={-6} cy={-8} r={2} fill={INK} />
    <circle cx={6} cy={-8} r={2} fill={INK} />
    <path {...L} strokeWidth={2.5} fill="none" d="M-3 -2C-1 0 1 0 3 -2" />
  </g>
)
const Dog = () => (
  <g>
    <path {...L} fill="#D9A066" d="M-20 -8C-20 -28 20 -28 20 -8V4C20 22 -20 22 -20 4Z" />
    <path {...L} fill="#8A5A34" d="M-18 -18C-32 -20 -32 4 -22 6C-18 2 -18 -8 -18 -18ZM18 -18C32 -20 32 4 22 6C18 2 18 -8 18 -18Z" />
    <circle cx={-8} cy={-7} r={2.6} fill={INK} />
    <circle cx={8} cy={-7} r={2.6} fill={INK} />
    <path {...L} strokeWidth={2.5} fill={INK} d="M-4 1H4L0 5Z" />
    <path {...L} strokeWidth={2.5} fill="none" d="M0 5V8C-3 13 -8 11 -8 9M0 8C3 13 8 11 8 9" />
  </g>
)
const Cone = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path {...L} strokeWidth={3} fill="#E8B36B" d="M-8 0H8L0 20Z" />
    <circle {...L} strokeWidth={3} cy={-5} r={9} fill="#FFF4EA" />
  </g>
)
const Note = ({ x, y, c = INK }: { x: number; y: number; c?: string }) => <path d={`M${x} ${y}V${y - 20}L${x + 12} ${y - 23}V${y - 4}`} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
const Rain = () => <path d="M30 20l-6 16M78 34l-6 16M120 14l-6 16M168 30l-6 16M214 16l-6 16M258 32l-6 16M298 18l-6 16M52 74l-6 16M238 78l-6 16M284 80l-6 16" stroke="#2A7FC0" strokeWidth={3.5} strokeLinecap="round" />

const draw: Record<JobId, (ran: Ran) => ReactNode> = {
  doorbell: (ran) => (
    <>
      <rect width={320} height={180} fill="#FFD9A8" />
      <path d="M0 156H320V180H0Z" fill="#B9835A" />
      <rect {...L} x={104} y={14} width={120} height={142} rx={4} fill="#D9652B" />
      <rect {...L} x={120} y={28} width={88} height={44} rx={4} fill="#FFE9C9" />
      <circle {...L} cx={210} cy={96} r={5} fill="#FFC83D" />
      <rect {...L} x={246} y={62} width={30} height={52} rx={10} fill="#34306A" />
      <circle cx={261} cy={78} r={8} fill={ran ? '#FFC83D' : '#8FD3F5'} stroke={INK} strokeWidth={3} />
      <circle cx={261} cy={100} r={5} fill="#FFF4EA" />
      <path {...L} fill="#7A4A30" d="M96 156H232L242 168H86Z" />
      <CurledCat />
      {ran === 'gen' && (
        <g transform="translate(52 78)">
          <rect {...L} x={-34} y={-46} width={68} height={88} rx={4} fill="#fff" />
          <SittingCat />
        </g>
      )}
    </>
  ),
  ices: (ran) => (
    <>
      <rect width={320} height={180} fill="#BFE6EE" />
      <path d="M0 150H320V180H0Z" fill="#E6C48F" />
      <circle {...L} cx={284} cy={34} r={19} fill="#FFC83D" />
      <path {...L} fill="#FFF4EA" d="M56 44H218V146H56Z" />
      <path {...L} fill="#FF8A47" d="M218 76H246L264 108V146H218Z" />
      <path {...L} fill="#8FD3F5" d="M226 84H242L254 106H226Z" />
      <path {...L} fill="#FF8A47" d="M48 44H226L216 64H58Z" />
      <path {...L} fill="#34306A" d="M76 74H198V112H76Z" />
      <circle {...L} cx={92} cy={148} r={15} fill="#34306A" />
      <circle {...L} cx={232} cy={148} r={15} fill="#34306A" />
      {ran === 'ml' && [94, 116, 138, 160, 182].map((x) => <Cone key={x} x={x} y={90} />)}
      {ran === 'rules' && (
        <g transform="rotate(-5 137 92)">
          <rect {...L} x={88} y={78} width={98} height={28} rx={4} fill="#fff" />
          <text x={137} y={98} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
            Sold out
          </text>
        </g>
      )}
      {ran === 'gen' && (
        <g transform="translate(137 104) scale(1.7)">
          <path {...L} strokeWidth={2.2} fill="#E8B36B" d="M-8 0H8L0 18Z" />
          <circle {...L} strokeWidth={2.2} cy={-6} r={11} fill="#FFB02E" />
          <path {...L} strokeWidth={2} fill="#FFF4EA" d="M3 -13C-5 -11 -5 -1 3 1C-1 -3 -1 -9 3 -13Z" />
        </g>
      )}
      {(ran === '' || ran === 'dl') && [116, 158].map((x) => <Cone key={x} x={x} y={90} />)}
    </>
  ),
  card: (ran) => (
    <>
      <rect width={320} height={180} fill="#C9B8FF" />
      <path d="M0 148H320V180H0Z" fill="#8C6BD9" />
      <path {...L} fill="#FFE9C9" d="M196 20L222 34V164L196 156Z" />
      <rect {...L} x={98} y={20} width={98} height={136} rx={3} fill={ran === 'gen' ? '#34306A' : '#fff'} />
      {ran === '' && (
        <text x={147} y={108} textAnchor="middle" fontSize={56} fontWeight={800} fill="#B9AEDC">
          ?
        </text>
      )}
      {ran === 'rules' && <path {...L} fill="none" d="M147 66A24 24 0 1 0 147.1 66M130 72L122 54L140 66M164 72L172 54L154 66" />}
      {(ran === 'ml' || ran === 'dl') && (
        <g transform="translate(147 92) scale(1.25)">
          <Dog />
        </g>
      )}
      {ran === 'dl' && <path d="M108 72V54H126M168 54H186V72M186 112V130H168M126 130H108V112" fill="none" stroke="#FF6B1A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}
      {ran === 'gen' && (
        <g>
          {[[112, 38], [180, 44], [114, 138], [184, 120], [150, 32]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={2.6} fill="#FFC83D" />
          ))}
          <path {...L} fill="#FFF4EA" d="M118 150C118 122 176 122 176 150V154H118Z" />
          <circle {...L} cx={147} cy={92} r={37} fill="#BFE6EE" />
          <g transform="translate(147 94)">
            <Dog />
          </g>
          <circle {...L} cx={147} cy={138} r={5} fill="#FF6B1A" />
        </g>
      )}
    </>
  ),
  noughts: (ran) => (
    <>
      <rect width={320} height={180} fill="#FFE08A" />
      <rect {...L} x={84} y={10} width={152} height={160} rx={10} fill="#FFF8F0" />
      <path {...L} strokeWidth={5} fill="none" d="M136 24V156M184 24V156M96 68H224M96 112H224" />
      <path stroke="#D9530A" strokeWidth={8} strokeLinecap="round" d="M104 32L126 54M126 32L104 54M149 32L171 54M171 32L149 54" />
      <circle cx={160} cy={90} r={12} fill="none" stroke="#2A7FC0" strokeWidth={8} />
      {ran === 'rules' ? (
        <circle cx={206} cy={44} r={12} fill="none" stroke="#2A7FC0" strokeWidth={8} />
      ) : (
        <text x={206} y={55} textAnchor="middle" fontSize={32} fontWeight={800} fill="#B59F84">
          ?
        </text>
      )}
      {ran === 'gen' && (
        <>
          <Note x={38} y={80} c="#D9530A" />
          <Note x={262} y={70} c="#D9530A" />
          <Note x={282} y={130} c="#D9530A" />
        </>
      )}
    </>
  ),
  bird: (ran) => (
    <>
      <rect width={320} height={180} fill="#FFF0C9" />
      <circle cx={60} cy={60} r={46} fill="#A9CF8A" />
      <circle cx={20} cy={110} r={44} fill="#8DBB70" />
      <path {...L} strokeWidth={9} stroke="#7A4A30" fill="none" d="M0 148C90 130 190 146 320 124" />
      <path {...L} strokeWidth={9} stroke={INK} d="M112 128L76 148" />
      <path {...L} fill="#34306A" d="M104 128C96 92 128 84 146 84C146 62 184 58 186 84C190 118 168 138 140 138C122 138 110 136 104 128Z" />
      <path {...L} fill="#FFB02E" d="M184 74L208 68L188 86Z" />
      <circle cx={170} cy={78} r={4.5} fill="#FFC83D" />
      <path {...L} fill="#4A4590" d="M116 118C122 100 142 100 152 110C146 126 128 130 116 118Z" />
      <Note x={222} y={60} c={ran === 'gen' ? '#D9530A' : INK} />
      <Note x={252} y={42} c={ran === 'gen' ? '#D9530A' : INK} />
      <Note x={276} y={78} c={ran === 'gen' ? '#D9530A' : INK} />
    </>
  ),
  bus: (ran) => (
    <>
      <rect width={320} height={180} fill="#B7CFE6" />
      <path d="M0 146H320V180H0Z" fill="#6A6787" />
      <path d="M130 164H170M200 164H240M270 164H310" stroke="#FFF4EA" strokeWidth={4} strokeLinecap="round" />
      <Rain />
      <path {...L} strokeWidth={6} d="M42 146V56" />
      <rect {...L} x={18} y={34} width={48} height={32} rx={5} fill="#FF6B1A" />
      <text x={42} y={56} textAnchor="middle" fontSize={16} fontWeight={800} fill={INK}>
        BUS
      </text>
      {/* the passenger, under an umbrella */}
      <path {...L} fill="#9D86FF" d="M78 146V116C78 104 102 104 102 116V146Z" />
      <circle {...L} cx={90} cy={94} r={12} fill="#C98B5E" />
      <path {...L} fill="none" d="M108 124V58" />
      <path {...L} fill="#FFC83D" d="M70 74C74 42 142 42 146 74Z" />
      {ran === 'ml' && (
        <g>
          <path {...L} fill="#D9652B" d="M164 62H300C306 62 310 66 310 72V146H164Z" />
          <path {...L} fill="#FFF4EA" d="M176 76H204V104H176ZM212 76H240V104H212ZM248 76H276V104H248ZM284 76H310V112H284Z" />
          <circle {...L} cx={192} cy={148} r={14} fill="#34306A" />
          <circle {...L} cx={280} cy={148} r={14} fill="#34306A" />
        </g>
      )}
    </>
  ),
}
const WHAT: Record<JobId, string> = {
  doorbell: 'A doorstep with a doorbell camera. A cat is curled up on the mat, with its legs tucked under it.',
  ices: 'An ice cream van on a hot, sunny day.',
  card: 'A birthday card for the app to fill in.',
  noughts: 'A game of noughts and crosses. Two crosses are in a row.',
  bird: 'A dark bird with a yellow beak, singing on a branch.',
  bus: 'A passenger with an umbrella waiting at a bus stop in the rain.',
}

export function Scene({ job, ran = '' }: { job: JobId; ran?: Ran }) {
  return (
    <svg viewBox="0 0 320 180" className="block w-full rounded-[18px] border-[3px] border-night font-display" role="img" aria-label={WHAT[job]}>
      {draw[job](ran)}
    </svg>
  )
}
