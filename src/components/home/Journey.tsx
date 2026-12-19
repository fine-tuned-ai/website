import { motion } from 'framer-motion'
import { latestEpisode } from '../../episodes'
import { seasons } from '../../episodes/seasons'
import { Tuni } from '../brand/Tuni'
import { Reveal } from '../ui/Reveal'

/** Seven seasons as a climb: from spotting AI to building it. */
export function Journey() {
  const now = latestEpisode()?.season ?? 1
  return (
    <section aria-labelledby="journey-heading" className="overflow-hidden py-20 sm:py-28">
      <div className="container-ft">
        <Reveal className="max-w-3xl">
          <p className="label-accent">The journey</p>
          <h2 id="journey-heading" className="mt-3 text-h1">
            From spotting AI to <span className="text-accent-text">building it.</span>
          </h2>
          <p className="mt-4 text-[1.15rem] font-bold text-ink-muted">Seven seasons. One idea at a time.</p>
        </Reveal>

        {/* Desktop: a staircase that climbs to the right */}
        <ol className="mt-8 hidden items-start gap-3 lg:flex" aria-label="Seasons">
          {seasons.map((s, i) => {
            const isNow = s.n === now
            const night = s.n === 7
            return (
              <motion.li
                key={s.n}
                className="relative flex-1"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ type: 'spring', stiffness: 140, damping: 16, delay: i * 0.07 }}
              >
                {/* every step stands in the same 360 px box, so the bottoms line up and the goals start level */}
                <div className="relative flex h-[360px] items-end">
                  {isNow && (
                    <div className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center" style={{ bottom: 120 + i * 38 + 8 }}>
                      <span className="tag tag-orange mb-1">We're here</span>
                      <span className="grid size-[104px] place-items-center rounded-full bg-orange-soft dark:bg-[#E9E6F7]">
                        <Tuni mood="happy" size={72} className="bob" />
                      </span>
                    </div>
                  )}
                  <div
                    className={`season-step flex w-full flex-col justify-between rounded-[22px] p-4 ${night ? 'dark:outline-2 dark:outline-cream/40' : ''}`}
                    style={{ height: 120 + i * 38, background: s.colour, color: s.ink, boxShadow: `0 8px 0 ${s.depth}` }}
                  >
                    <span className="font-display text-[2.6rem] font-bold leading-none opacity-90">{s.n}</span>
                    <span className="font-display text-[1.3rem] font-bold leading-tight">{s.name}</span>
                  </div>
                </div>
                <p className="mt-5 px-1 text-[0.88rem] font-bold leading-snug text-ink-muted">{s.goal}</p>
              </motion.li>
            )
          })}
        </ol>

        {/* Phone and tablet: a path down the page */}
        <ol className="relative mt-12 grid gap-3 lg:hidden" aria-label="Seasons">
          <span className="absolute bottom-6 left-[29px] top-6 w-1 rounded-full bg-line" aria-hidden />
          {seasons.map((s, i) => {
            const isNow = s.n === now
            const night = s.n === 7
            return (
              <motion.li
                key={s.n}
                className="relative flex items-center gap-4"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.04 }}
              >
                <span
                  className={`relative grid size-[62px] shrink-0 place-items-center rounded-[18px] font-display text-[1.8rem] font-bold ${night ? 'dark:outline-2 dark:outline-cream/40' : ''}`}
                  style={{ background: s.colour, color: s.ink, boxShadow: `0 5px 0 ${s.depth}` }}
                >
                  {s.n}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.5rem] font-bold leading-tight">{s.name}</span>
                  <span className="mt-0.5 block text-[0.9rem] font-bold leading-snug text-ink-muted">{s.goal}</span>
                  {isNow && <span className="tag tag-orange mt-1.5">We're here</span>}
                </span>
                {isNow && (
                  <span className="ml-auto grid size-14 shrink-0 place-items-center rounded-full bg-orange-soft dark:bg-[#E9E6F7]">
                    <Tuni mood="happy" size={40} className="bob" />
                  </span>
                )}
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
