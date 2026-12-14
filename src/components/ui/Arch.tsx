import type { ReactNode } from 'react'

/**
 * The arch: the brand's photo frame. A lighter tint of the background colour,
 * with a person (or character) standing inside it.
 */
export function Arch({
  tint = 'rgba(255,255,255,0.28)',
  person = 'rgba(255,255,255,0.72)',
  children,
  className = '',
  label,
}: {
  tint?: string
  person?: string
  children?: ReactNode
  className?: string
  label?: string
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: tint, borderRadius: '999px 999px 0 0' }}>
      {children ?? (
        <svg viewBox="0 0 200 260" className="absolute inset-x-0 bottom-0 h-[78%] w-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
          <circle cx="100" cy="92" r="40" fill={person} />
          <path d="M28 260 C28 192 60 160 100 160 C140 160 172 192 172 260 Z" fill={person} />
        </svg>
      )}
      {label && <span className="absolute left-1/2 top-[14%] -translate-x-1/2 text-xs font-extrabold text-night/80">{label}</span>}
    </div>
  )
}
