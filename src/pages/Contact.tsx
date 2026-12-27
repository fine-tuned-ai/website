import { motion } from 'framer-motion'
import { useId, useRef, useState, type FormEvent, type ReactNode, type RefObject, type SVGProps } from 'react'
import { Tuni } from '../components/brand/Tuni'
import { Bulb, Instagram, Mail, Users, YouTube } from '../components/ui/icons'
import { HeroEyebrow, PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { TuniStage } from '../components/ui/TuniStage'
import { hasLink, site } from '../config'
import { usePageTitle } from '../lib/usePageTitle'

const ROLES = ['Parent', 'Teacher', 'Student', 'Other'] as const
/** Long mailto: links get cut off or refused by some email apps, so messages stay short. */
const MAX_MESSAGE = 1500
const TOPICS = ['A question', 'An idea for an episode', 'I spotted a mistake', 'Working together', 'Something else'] as const
type Topic = (typeof TOPICS)[number]

const icon = (size = 26): SVGProps<SVGSVGElement> => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true })
const Question = () => (
  <svg {...icon()}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.3 9.4a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.4-2.7 4" />
    <circle cx="12" cy="17.6" r="0.6" fill="currentColor" />
  </svg>
)
const Magnifier = () => (
  <svg {...icon()}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 20 20M8 10.5h5" />
  </svg>
)

/** Shortcuts that pick the topic for you. Colours are brand season colours, each with a readable ink. */
const PICKS: { topic: Topic; label: string; icon: ReactNode; bg: string; depth: string; ink: string }[] = [
  { topic: 'A question', label: 'Ask a question', icon: <Question />, bg: '#FF6B1A', depth: '#D9530A', ink: '#1D1B3A' },
  { topic: 'An idea for an episode', label: 'Suggest an episode', icon: <Bulb size={26} />, bg: '#FFC83D', depth: '#E0A410', ink: '#1D1B3A' },
  { topic: 'I spotted a mistake', label: 'Report a mistake', icon: <Magnifier />, bg: '#2AA8F2', depth: '#1A86C4', ink: '#1D1B3A' },
  { topic: 'Working together', label: 'Work with us', icon: <Users size={26} />, bg: '#7B5CFF', depth: '#5B3FDB', ink: '#FFFFFF' },
]

const socials = [
  { href: site.links.youtube, label: 'YouTube', icon: <YouTube size={20} /> },
  { href: site.links.instagram, label: 'Instagram', icon: <Instagram size={20} /> },
].filter((s) => hasLink(s.href))

export default function Contact() {
  usePageTitle('Contact', 'Write to finetuned: questions, ideas for an episode, or a mistake you spotted. Students, parents, teachers and beginners welcome.')
  const [topic, setTopic] = useState<Topic>('A question')
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const ready = hasLink(site.email)

  return (
    <>
      <PageHero
        eyebrow={<HeroEyebrow>Contact</HeroEyebrow>}
        title="Say hello."
        intro="Got a question, an idea or a fix for us? We'd love to hear it."
        visual={<Tuni mood="happy" size={220} className="bob w-[120px]! md:w-[220px]!" />}
      />

      <section className="container-ft grid gap-10 pt-12 sm:pt-16 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <Reveal>
          <h2 className="text-h2">What's on your mind?</h2>
          <p className="mt-2 font-semibold text-ink-muted">Pick one and we'll set up your message.</p>
          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-4" role="group" aria-label="Pick a topic">
            {PICKS.map((p) => {
              const on = topic === p.topic
              return (
                <motion.button
                  key={p.topic}
                  type="button"
                  disabled={!ready}
                  aria-pressed={on}
                  onClick={() => {
                    setTopic(p.topic)
                    messageRef.current?.focus({ preventScroll: window.matchMedia('(min-width: 1024px)').matches })
                  }}
                  animate={{ y: on ? 4 : 0 }}
                  whileHover={ready && !on ? { y: -3 } : undefined}
                  whileTap={ready ? { y: 4 } : undefined}
                  transition={{ type: 'spring', stiffness: 500, damping: 26 }}
                  className="relative flex min-h-[124px] flex-col justify-between rounded-[20px] p-4 text-start font-display text-[1.15rem] font-bold leading-tight outline-offset-4 disabled:cursor-not-allowed sm:min-h-[140px] sm:p-5 sm:text-[1.3rem]"
                  style={{ background: p.bg, color: p.ink, boxShadow: `0 ${on ? 2 : 6}px 0 ${p.depth}` }}
                >
                  <span className="grid size-11 place-items-center rounded-[12px] bg-white/90 text-night">{p.icon}</span>
                  <span>{p.label}</span>
                  {on && ready && (
                    <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-white text-night" aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                  )}
                </motion.button>
              )
            })}
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-[20px] border-2 border-dashed border-line p-4 sm:p-5">
            <TuniStage mood="proud" size={68} />
            <p className="font-bold">
              Students, parents, teachers and beginners: <span className="text-accent-text">all welcome.</span>
            </p>
          </div>

          {socials.length > 0 && (
            <div className="mt-10">
              <p className="eyebrow">Or find us on</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    {s.icon} {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm topic={topic} setTopic={setTopic} messageRef={messageRef} />
        </Reveal>
      </section>
    </>
  )
}

function ContactForm({ topic, setTopic, messageRef }: { topic: Topic; setTopic: (t: Topic) => void; messageRef: RefObject<HTMLTextAreaElement | null> }) {
  const id = useId()
  const email = site.email.trim()
  const ready = hasLink(email)
  const [name, setName] = useState('')
  const [role, setRole] = useState<(typeof ROLES)[number]>('Parent')
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)
  const [opened, setOpened] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ready) return
    if (!message.trim()) {
      setError(true)
      messageRef.current?.focus()
      return
    }
    const subject = `[finetuned] ${topic}`
    const body = [`Name: ${name.trim() || 'Not given'}`, `I am a: ${role}`, `Topic: ${topic}`, '', message.trim()].join('\n')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const label = 'mb-2 block font-extrabold'
  return (
    <form onSubmit={submit} noValidate className="card overflow-hidden" aria-labelledby={`${id}-title`} aria-describedby={`${id}-how`}>
      {/* the letter's header */}
      <div className="flex items-center gap-3 bg-night px-6 py-4 text-white sm:px-8 dark:bg-night-depth">
        <span className="grid size-10 place-items-center rounded-[12px] bg-orange text-night" aria-hidden>
          <Mail size={22} />
        </span>
        <div>
          <h2 id={`${id}-title`} className="font-display text-[1.3rem] font-bold leading-tight">
            A note to finetuned
          </h2>
          <p id={`${id}-how`} className="text-sm font-semibold text-white/75">
            Opens your email app, ready to send.
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {!ready && (
          <p className="mb-6 flex items-center gap-3 rounded-[14px] border-2 border-dashed border-line px-4 py-3 font-bold" role="note">
            <TuniStage mood="learning" size={48} />
            Our inbox opens soon. Thanks for your patience!
          </p>
        )}

        <fieldset disabled={!ready} className="grid gap-5 disabled:opacity-60">
          <legend className="sr-only">Your message</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={label}>
                Your name <span className="font-semibold text-ink-muted">(optional)</span>
              </label>
              <input id={`${id}-name`} className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={80} />
            </div>
            <div>
              <label htmlFor={`${id}-role`} className={label}>
                I am a…
              </label>
              <select id={`${id}-role`} className="field" value={role} onChange={(e) => setRole(e.target.value as typeof role)}>
                {ROLES.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-topic`} className={label}>
              Topic
            </label>
            <select id={`${id}-topic`} className="field" value={topic} onChange={(e) => setTopic(e.target.value as Topic)}>
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-message`} className={label}>
              Message
            </label>
            <textarea
              id={`${id}-message`}
              ref={messageRef}
              className="field min-h-[150px] resize-y leading-relaxed"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (error && e.target.value.trim()) setError(false)
              }}
              required
              aria-required="true"
              aria-invalid={error || undefined}
              aria-describedby={error ? `${id}-message-error ${id}-message-count` : `${id}-message-count`}
              maxLength={MAX_MESSAGE}
            />
            <div className="mt-2 flex items-start justify-between gap-3">
              {error ? (
                <p id={`${id}-message-error`} className="font-extrabold text-accent-text">
                  Write a few words first.
                </p>
              ) : (
                <span />
              )}
              <p id={`${id}-message-count`} className={`shrink-0 text-sm font-bold tabular-nums ${message.length >= MAX_MESSAGE ? 'text-accent-text' : 'text-ink-muted'}`}>
                {message.length} / {MAX_MESSAGE}
                <span className="sr-only"> characters</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button type="submit" className="btn btn-lg">
              <Mail size={20} /> Open my email app
            </button>
            <p className="text-[0.95rem] font-semibold text-ink-muted">Under 18? Ask a parent or teacher first.</p>
          </div>
        </fieldset>

        <div aria-live="polite">
          {opened && (
            <p className="mt-5 rounded-[12px] border-2 border-line bg-surface-2 px-4 py-3 font-semibold">
              Your email app should be open now: press send there. Nothing opened? Write to{' '}
              <a href={`mailto:${email}`} className="font-extrabold text-accent-text underline underline-offset-2">
                {email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
