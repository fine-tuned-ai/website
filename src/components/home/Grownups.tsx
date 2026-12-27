import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../ui/Reveal'
import { ArrowRight, Lock, Printer, Shield, UserOff } from '../ui/icons'

const CHIPS: { icon: ReactNode; title: string; bg: string; depth: string }[] = [
  { icon: <UserOff size={26} />, title: 'Nothing to sign up for', bg: '#2AA8F2', depth: '#1A86C4' },
  { icon: <Lock size={26} />, title: 'Progress stays in your browser', bg: '#FFC83D', depth: '#E0A410' },
  { icon: <Shield size={26} />, title: 'No personal details asked', bg: '#FF6B1A', depth: '#D9530A' },
  { icon: <Printer size={26} />, title: 'Printable for class', bg: '#7B5CFF', depth: '#5B3FDB' },
]

/** For parents and teachers: four promises at a glance. */
export function Grownups() {
  return (
    <section aria-labelledby="grownups-heading" className="container-ft pb-20 sm:pb-28">
      <div className="rounded-[32px] border-2 border-line bg-surface p-6 sm:p-10 lg:p-12" style={{ boxShadow: '0 8px 0 var(--depth)' }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="label-accent">For parents &amp; teachers</p>
            <h2 id="grownups-heading" className="mt-3 text-h2">
              Learn alongside them.
            </h2>
            <p className="mt-2 text-[1.1rem] font-bold text-ink-muted">Made for students, parents, teachers and anyone completely new to AI.</p>
          </Reveal>
          <Link to="/about" className="inline-flex min-h-11 items-center gap-1.5 font-extrabold text-accent-text hover:underline">
            More about finetuned <ArrowRight size={18} />
          </Link>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CHIPS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06} className="flex items-center gap-3.5 rounded-[20px] bg-surface-2 p-3.5 pr-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-[16px] text-night" style={{ background: c.bg, boxShadow: `0 4px 0 ${c.depth}` }}>
                {c.icon}
              </span>
              <span className="font-display text-[1.2rem] font-bold leading-tight">{c.title}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
