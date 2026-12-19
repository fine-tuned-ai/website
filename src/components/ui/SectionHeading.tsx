import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/**
 * A section header: small eyebrow, big Fredoka title on the left,
 * a calm muted line on the right (stacks on small screens).
 */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  id,
  className = '',
  titleClassName = '',
}: {
  eyebrow?: string
  title: ReactNode
  aside?: ReactNode
  /** id for the h2, so the section can point at it with aria-labelledby */
  id?: string
  className?: string
  titleClassName?: string
}) {
  return (
    <Reveal className={`grid gap-4 md:gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end ${className}`}>
      <div>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={id} className={`text-h2 ${titleClassName}`}>
          {title}
        </h2>
      </div>
      {aside && <p className="max-w-xl text-[1.0625rem] font-semibold leading-relaxed text-ink-muted lg:justify-self-end lg:text-end">{aside}</p>}
    </Reveal>
  )
}
