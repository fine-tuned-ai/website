import type { MachineId } from './content'

// The five everyday machines, drawn in the brand's flat style: ink outlines, solid colours.
const INK = '#28221F'
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

const PICTURES: Record<MachineId, React.ReactNode> = {
  calculator: (
    <>
      <rect x={52} y={10} width={96} height={136} rx={14} fill="#4E6A8A" {...line} />
      <rect x={64} y={24} width={72} height={28} rx={6} fill="#DCE9D5" {...line} strokeWidth={3} />
      <text x={130} y={46} textAnchor="end" fontFamily="Fredoka" fontWeight={600} fontSize={22} fill="#1D1B3A">
        12
      </text>
      {[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={64 + c * 19} y={64 + r * 24} width={15} height={17} rx={4} fill={c === 3 ? '#FF6B1A' : '#FFF4EA'} {...line} strokeWidth={2.5} />))}
    </>
  ),
  faces: (
    <>
      <rect x={30} y={18} width={140} height={122} rx={16} fill="#1D1B3A" {...line} />
      <rect x={40} y={28} width={120} height={102} rx={8} fill="#BFD9E8" />
      <path d="M62 130 C64 108 82 104 100 104 C118 104 136 108 138 130 Z" fill="#7B5CFF" {...line} />
      <circle cx={100} cy={78} r={25} fill="#B97A50" {...line} />
      <path d="M75 76 C74 48 126 48 125 76 C116 66 92 70 75 76 Z" fill={INK} />
      <circle cx={91} cy={80} r={2.8} fill={INK} />
      <circle cx={109} cy={80} r={2.8} fill={INK} />
      <path d="M92 90 Q100 97 108 90" fill="none" {...line} strokeWidth={3} />
      <path d="M66 56 V44 H78 M122 44 H134 V56 M134 98 V110 H122 M78 110 H66 V98" fill="none" stroke="#FFC83D" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  lift: (
    <>
      <rect x={38} y={10} width={88} height={136} rx={6} fill="#8B8798" {...line} />
      <rect x={48} y={34} width={34} height={112} fill="#D9D6E0" {...line} strokeWidth={3} />
      <rect x={82} y={34} width={34} height={112} fill="#D9D6E0" {...line} strokeWidth={3} />
      <rect x={66} y={15} width={32} height={15} rx={4} fill="#1D1B3A" />
      <text x={82} y={27.5} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={14} fill="#FF8A47">
        3
      </text>
      <rect x={138} y={46} width={30} height={76} rx={8} fill="#FFF4EA" {...line} strokeWidth={3} />
      {['3', '2', '1'].map((n, i) => (
        <g key={n}>
          <circle cx={153} cy={60 + i * 24} r={9} fill={i === 0 ? '#FF6B1A' : '#FFFFFF'} {...line} strokeWidth={2.5} />
          <text x={153} y={64.5 + i * 24} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={12} fill="#1D1B3A">
            {n}
          </text>
        </g>
      ))}
    </>
  ),
  flower: (
    <>
      <rect x={58} y={6} width={84} height={144} rx={14} fill="#1D1B3A" {...line} />
      <rect x={65} y={18} width={70} height={120} rx={5} fill="#CFE3C8" />
      <path d="M100 74 C98 92 102 100 100 112" fill="none" stroke="#4F7B45" strokeWidth={5} strokeLinecap="round" />
      <path d="M100 100 C112 88 122 92 124 96 C116 104 108 104 100 100 Z" fill="#6F9D5E" {...line} strokeWidth={2.5} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx={100} cy={40} rx={8.5} ry={13} fill="#FFC83D" {...line} strokeWidth={2.5} transform={`rotate(${a} 100 56)`} />
      ))}
      <circle cx={100} cy={56} r={9} fill="#7A4A2B" {...line} strokeWidth={2.5} />
      <rect x={70} y={114} width={60} height={19} rx={6} fill="#FFFFFF" />
      <text x={100} y={128} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={12.5} fill="#1D1B3A">
        Sunflower
      </text>
    </>
  ),
  washing: (
    <>
      <rect x={42} y={12} width={116} height={134} rx={10} fill="#FBFAF7" {...line} />
      <path d="M42 42 H158" {...line} strokeWidth={3} />
      <circle cx={60} cy={27} r={7} fill="#FF6B1A" {...line} strokeWidth={2.5} />
      <rect x={104} y={18} width={44} height={18} rx={4} fill="#1D1B3A" />
      <text x={126} y={32} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={14} fill="#FF8A47">
        0:40
      </text>
      <circle cx={100} cy={94} r={39} fill="#8B8798" {...line} />
      <circle cx={100} cy={94} r={28} fill="#BFD9E8" {...line} strokeWidth={3} />
      <path d="M73 98 Q82 88 92 98 T112 98 T127 96 C126 112 114 121 100 121 C86 121 75 112 73 98 Z" fill="#2AA8F2" />
    </>
  ),
}

export function MachinePicture({ id }: { id: MachineId }) {
  return (
    <span className="mx-auto grid size-[176px] place-items-center rounded-full bg-[var(--ak-tuni-stage)] ring-4 ring-[var(--ak-stage-blob)]">
      <svg viewBox="0 0 200 156" className="w-[150px]" aria-hidden>
        {PICTURES[id]}
      </svg>
    </span>
  )
}
