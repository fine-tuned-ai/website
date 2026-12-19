import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useEpisode } from './context'
import { registerPrintSheet } from './printing'

type PrintSheetProps = {
  /** the worksheet: SheetSection blocks, in order, answers last */
  children: ReactNode
  /** defaults to the activity's name */
  title?: ReactNode
  /** one line under the title, e.g. "Learn from examples, then test yourself" */
  subtitle?: ReactNode
}

/**
 * The printable worksheet. Invisible on screen; while it is on the page, ActivityFrame shows "Print worksheet",
 * which prints this sheet and nothing else. Black on white, for classrooms and fridges.
 */
export function PrintSheet({ children, title, subtitle }: PrintSheetProps) {
  const episode = useEpisode()
  // The sheet lives in its own <div class="print-root"> directly under <body>, the only thing printed.
  const [host] = useState(() => {
    const el = document.createElement('div')
    el.className = 'print-root'
    return el
  })
  useEffect(() => {
    document.body.appendChild(host)
    const unregister = registerPrintSheet()
    return () => {
      unregister()
      host.remove()
    }
  }, [host])
  return createPortal(
    <article className="mx-auto max-w-[180mm] font-sans text-[11pt] leading-snug text-black">
      <header className="flex items-end justify-between gap-6 border-b-[2.5pt] border-black pb-2">
        <div>
          <p className="text-[9pt] font-extrabold tracking-[0.04em]">
            finetuned · Episode {episode.number}: {episode.title}
          </p>
          <h1 className="mt-1 font-display text-[22pt] leading-tight font-bold">{title ?? episode.activity.name}</h1>
          {subtitle && <p className="mt-0.5 text-[11pt]">{subtitle}</p>}
        </div>
        <p className="shrink-0 text-end text-[9pt]">
          Name ____________________
          <br />
          <span className="font-display text-[11pt] font-bold">finetuned</span> · Tune your mind to AI.
        </p>
      </header>
      <div className="mt-4 space-y-5">{children}</div>
    </article>,
    host,
  )
}

/** A titled block of the worksheet. `breakBefore` starts it on a new page (use for the answers). */
export function SheetSection({ title, children, breakBefore }: { title: ReactNode; children: ReactNode; breakBefore?: boolean }) {
  return (
    <section className={`break-inside-avoid ${breakBefore ? 'break-before-page' : ''}`}>
      <h2 className="mb-1.5 border-b border-black/40 pb-0.5 font-display text-[13pt] font-bold">{title}</h2>
      <div className="space-y-1.5">{children}</div>
    </section>
  )
}

/** Blank ruled lines to write on. */
export function SheetLines({ count = 3 }: { count?: number }) {
  return (
    <div aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-[9mm] border-b border-black/50" />
      ))}
    </div>
  )
}

/** An empty tick box with a label, e.g. ☐ Junk */
export function SheetBox({ children }: { children: ReactNode }) {
  return (
    <span className="mr-4 inline-flex items-center gap-1.5 whitespace-nowrap">
      <span className="inline-block size-[4.5mm] border-[1.2pt] border-black" />
      {children}
    </span>
  )
}
