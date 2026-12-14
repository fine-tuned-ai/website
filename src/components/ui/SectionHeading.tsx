import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/**
 * The guide's page header: small numbered eyebrow, big Fredoka title on the left,
 * a calm muted line on the right (stacks on small screens).
 */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  level = 2,
  className = '',
  titleClassName = '',
  onColor = false,
}: {
  eyebrow?: string
  title: ReactNode
  aside?: ReactNode
  level?: 1 | 2
  className?: string
  titleClassName?: string
  onColor?: boolean
}) {
  const H = level === 1 ? 'h1' : 'h2'
  return (
    <Reveal className={`grid gap-4 md:gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end ${className}`}>
      <div>
        {eyebrow && <p className={`eyebrow mb-3 ${onColor ? '!text-night/75' : ''}`}>{eyebrow}</p>}
        <H className={`${level === 1 ? 'text-h1' : 'text-h2'} ${titleClassName}`}>{title}</H>
      </div>
      {aside && (
        <p className={`max-w-xl text-[1.0625rem] font-semibold leading-relaxed lg:justify-self-end lg:text-right ${onColor ? 'text-night/85' : 'text-ink-muted'}`}>
          {aside}
        </p>
      )}
    </Reveal>
  )
}
