import type { ReactNode } from 'react'
import { Camera, Cart, FaceScan, Film, Keyboard, MapPin, Mail, Mic, Music, Translate } from '../ui/icons'

const PLACES: { label: string; icon: ReactNode; colour: string }[] = [
  { label: 'Spam filter', icon: <Mail size={22} />, colour: '#FF6B1A' },
  { label: 'Maps', icon: <MapPin size={22} />, colour: '#2AA8F2' },
  { label: 'Keyboard suggestions', icon: <Keyboard size={22} />, colour: '#FFC83D' },
  { label: 'Face unlock', icon: <FaceScan size={22} />, colour: '#7B5CFF' },
  { label: 'Video recommendations', icon: <Film size={22} />, colour: '#FF6B1A' },
  { label: 'Voice assistants', icon: <Mic size={22} />, colour: '#2AA8F2' },
  { label: 'Photo search', icon: <Camera size={22} />, colour: '#FFC83D' },
  { label: 'Translation', icon: <Translate size={22} />, colour: '#7B5CFF' },
  { label: 'Song picks', icon: <Music size={22} />, colour: '#FF6B1A' },
  { label: 'Shopping suggestions', icon: <Cart size={22} />, colour: '#2AA8F2' },
]

/** "AI is hiding in…" everyday places, rolling by. Pauses on hover; still for reduced motion. */
export function PlacesMarquee() {
  return (
    <section aria-label="Places AI hides in everyday life" className="relative overflow-hidden bg-night py-5 text-cream sm:py-6 dark:bg-night-depth">
      <p className="sr-only">AI is hiding in: {PLACES.map((p) => p.label).join(', ')}.</p>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-0">
        <span className="relative z-10 shrink-0 sm:ml-[clamp(1.125rem,4vw,2.5rem)] sm:mr-1 rotate-[-3deg] rounded-xl bg-orange px-3.5 py-2 font-hand text-[1.25rem] font-bold leading-none text-night " style={{ boxShadow: '0 4px 0 #D9530A' }} aria-hidden>
          AI is hiding in…
        </span>
        <div className="marquee-mask w-full min-w-0 flex-1 overflow-hidden" aria-hidden>
          <div className="ft-marquee flex w-max">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
                {PLACES.map((p) => (
                  <li key={p.label} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] py-2 pl-2 pr-5">
                    <span className="grid size-10 place-items-center rounded-xl text-night" style={{ background: p.colour }}>
                      {p.icon}
                    </span>
                    <span className="whitespace-nowrap font-display text-[1.35rem] font-semibold sm:text-[1.6rem]">{p.label}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
