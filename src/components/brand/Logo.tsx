import { useId } from 'react'

/** The mark's wave, traced from the brand guide (viewBox 0 0 100 100). */
export const MARK_WAVE =
  'M17 52.5 C19.5 46 21 39.5 23.6 39.5 C26.6 39.5 25.8 57 28.6 57 C31.2 57 30.2 41 32.4 41 C34.8 41 34.6 54.5 37 54.5 C40.4 54.5 42.2 32 49.6 32 C57.6 32 61.6 58.6 70.4 58.6 C76.8 58.6 80.4 49 82.4 42'

type Tone = 'light' | 'orange' | 'night'

/**
 * App-icon mark. On orange backgrounds the tile turns white and the wave orange,
 * exactly like the guide's cover. Always one colour wave, never stretched, rotated or glowing.
 */
export function LogoMark({ size = 44, tone = 'light', className = '', title }: { size?: number; tone?: Tone; className?: string; title?: string }) {
  const id = useId()
  const onOrange = tone === 'orange'
  const tile = onOrange ? '#FFFFFF' : '#FF6B1A'
  const depth = '#D9530A'
  const wave = onOrange ? '#FF6B1A' : '#FFFFFF'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? id : undefined}
    >
      {title && <title id={id}>{title}</title>}
      <rect x="2" y="7" width="96" height="91" rx="24" fill={depth} />
      <rect x="2" y="2" width="96" height="91" rx="24" fill={tile} />
      <path d={MARK_WAVE} fill="none" stroke={wave} strokeWidth="7.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="82.4" cy="40.8" r="7.6" fill={wave} />
      <circle cx="82.4" cy="40.8" r="4.2" fill="#1D1B3A" />
    </svg>
  )
}

/** Round profile-picture version of the mark: clear at 40px. */
export function LogoBadge({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="50" fill="#FF6B1A" />
      <g transform="translate(-2 4) scale(1.04)">
        <path d={MARK_WAVE} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="82.4" cy="40.8" r="7.8" fill="#fff" />
        <circle cx="82.4" cy="40.8" r="4.3" fill="#1D1B3A" />
      </g>
    </svg>
  )
}

/**
 * Primary lockup: mark + lowercase wordmark, always in this order.
 * tone="light" → Night wordmark (on white/cream) · "orange" → white with orange depth · "night" → white.
 */
export function Logo({ tone = 'light', height = 40, className = '' }: { tone?: Tone; height?: number; className?: string }) {
  const word =
    tone === 'light'
      ? { color: 'var(--color-night)', shadow: 'none' }
      : tone === 'orange'
        ? { color: '#FFFFFF', shadow: '0 0.06em 0 #D9530A' }
        : { color: '#FFFFFF', shadow: 'none' }
  return (
    <span className={`inline-flex items-center select-none ${className}`} style={{ gap: height * 0.26 }} aria-label="finetuned">
      <LogoMark size={height} tone={tone} />
      <span
        aria-hidden
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: height * 0.98,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          color: word.color,
          textShadow: word.shadow,
          transform: `translateY(-${height * 0.05}px)`,
        }}
      >
        finetuned
      </span>
    </span>
  )
}
