/**
 * Verdict chip: the AI's answer. Green tick = AI got it right, pink cross = AI got it wrong.
 * Green and pink are reserved for verdicts only.
 */
export function VerdictChip({ right, text, size = 'md', className = '' }: { right?: boolean; text: string; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sz =
    size === 'lg'
      ? 'text-[clamp(1rem,2.2vw,1.35rem)] px-4 py-2 rounded-[14px] border-[3px]'
      : size === 'sm'
        ? 'text-[0.8rem] px-2.5 py-1 rounded-[10px] border-2'
        : 'text-[0.95rem] px-3 py-1.5 rounded-xl border-[2.5px]'
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap bg-white font-extrabold text-night ${sz} ${className}`}
      style={{ borderColor: '#1D1B3A', boxShadow: '0 4px 0 #1D1B3A' }}
    >
      {right === undefined ? null : right ? (
        <span aria-hidden className="text-verdict-right">
          ✓
        </span>
      ) : (
        <span aria-hidden className="text-verdict-wrong">
          ✗
        </span>
      )}
      <span className="sr-only">{right === undefined ? '' : right ? 'AI got it right: ' : 'AI got it wrong: '}</span>
      {text}
    </span>
  )
}

/** Big verdict blocks: "✓ AI got it right" / "✗ AI got it wrong". */
export function VerdictBlock({ right, children }: { right: boolean; children: React.ReactNode }) {
  return (
    <div
      className="rounded-[20px] p-5 font-extrabold text-night"
      style={{ background: right ? '#2CCB8A' : '#FF4B6E', boxShadow: `0 6px 0 ${right ? '#1F9E69' : '#D6304F'}` }}
    >
      {children}
    </div>
  )
}
