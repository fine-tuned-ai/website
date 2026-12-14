const WORDS = ['try', 'guess', 'break', 'build', 'why?', "let's test it"]

/** The words we use, rolling by. Pauses for reduced motion via the global rule. */
export function WordsMarquee() {
  const row = [...WORDS, ...WORDS, ...WORDS]
  return (
    <div className="relative overflow-hidden border-y-2 border-night-depth bg-night py-4 text-cream sm:py-5 dark:bg-night-depth" aria-label="Words we use: try, guess, break, build, why, let's test it">
      <div className="ft-marquee flex w-max" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-8 font-display text-[1.6rem] font-bold sm:gap-12 sm:text-[2.1rem]">
                {w}
                <svg viewBox="0 0 30 30" className="size-5 sm:size-6" aria-hidden>
                  <circle cx="15" cy="15" r="12" fill="#FF6B1A" />
                  <circle cx="15" cy="15" r="6.5" fill="#1D1B3A" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
