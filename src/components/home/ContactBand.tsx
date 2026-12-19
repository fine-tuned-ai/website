import { Link } from 'react-router-dom'
import { hasLink, site } from '../../config'
import { Tuni } from '../brand/Tuni'
import { Reveal } from '../ui/Reveal'
import { Instagram, Mail, YouTube } from '../ui/icons'

const socials = [
  { href: site.links.youtube, label: 'YouTube', icon: <YouTube size={20} /> },
  { href: site.links.instagram, label: 'Instagram', icon: <Instagram size={20} /> },
].filter((s) => hasLink(s.href))

/** The last band before the footer: say hello, and follow if the channels are live. */
export function ContactBand() {
  return (
    <section aria-labelledby="hello-heading" className="relative overflow-hidden bg-orange text-night">
      <div className="container-ft grid items-center gap-8 py-16 sm:py-20 md:grid-cols-[auto_1fr] md:gap-12">
        <Reveal className="mx-auto md:mx-0">
          <div className="grid size-[180px] place-items-center rounded-full bg-[#FF9A5C] sm:size-[220px]" style={{ boxShadow: '0 8px 0 #D9530A' }}>
            <Tuni mood="happy" size={150} className="bob translate-y-2 sm:!w-[180px]" />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="max-md:text-center">
          <h2 id="hello-heading" className="text-display text-white text-raised">
            Say hello.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[1.2rem] font-bold leading-snug md:mx-0">A question, an idea or an AI mystery you want explained? Write to us.</p>
          <div className="mt-7 flex flex-wrap gap-3 max-md:justify-center">
            <Link to="/contact" className="btn btn-night btn-lg dark:![--btn-bg:var(--color-night)] dark:![--btn-ink:#fff] dark:![--btn-depth:var(--color-night-depth)]">
              <Mail size={20} /> Get in touch
            </Link>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-white btn-lg">
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
