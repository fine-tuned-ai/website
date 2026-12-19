import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { IconChat, IconMail } from './icons'

type App = 'messages' | 'mail' | 'chat'
const APPS: Record<App, { name: string; bg: string; icon: ReactNode }> = {
  messages: { name: 'Messages', bg: 'bg-s2', icon: <IconChat size={13} className="text-white" /> },
  mail: { name: 'Mail', bg: 'bg-s2', icon: <IconMail size={13} className="text-white" strokeWidth={3} /> },
  chat: { name: 'Chat', bg: 'bg-s5', icon: <IconChat size={13} className="text-white" /> },
}

type MessageCardProps = {
  /** the message itself: a string, or a TapText */
  body: ReactNode
  /** who it's from, as a phone would show it; leave out when the sender would give the answer away */
  sender?: ReactNode
  /** a round badge before the text, e.g. the message's letter "A" (reads as a contact photo) */
  avatar?: ReactNode
  /** which drawn app it arrived in; `false` hides the app row */
  app?: App | false
  /** shown top right, like a phone: "now", "2m ago", "9:05" */
  time?: string
  /** a Stamp (or any badge) pinned to the top-right corner */
  stamp?: ReactNode
  /** extra content under the body, e.g. ChoiceButtons */
  children?: ReactNode
  /** smaller padding and type, for lists and piles */
  compact?: boolean
  className?: string
}

/**
 * A message as it looks on a phone: a notification card with app icon, app name, time, sender and text.
 * Drawn, never a screenshot. Light card in light mode, dark card in dark mode (like a real phone).
 */
export function MessageCard({ body, sender, avatar, app = 'messages', time = 'now', stamp, children, compact, className = '' }: MessageCardProps) {
  const a = app ? APPS[app] : null
  return (
    <article
      className={[
        'relative rounded-[20px] border-2 border-[var(--ak-card-line)] bg-[var(--ak-card)] text-left text-[var(--ak-card-ink)] shadow-[0_5px_0_var(--ak-card-depth)]',
        compact ? 'px-3.5 py-3' : 'px-4 py-3.5 sm:px-5 sm:py-4',
        className,
      ].join(' ')}
    >
      {a && (
        <div className="flex items-center gap-2 text-[0.76rem] font-extrabold tracking-wide text-[var(--ak-card-muted)] uppercase">
          <span aria-hidden className={`grid size-5 place-items-center rounded-[6px] ${a.bg}`}>
            {a.icon}
          </span>
          <span>{a.name}</span>
          {time && <span className={`ml-auto font-bold tracking-normal normal-case ${stamp ? 'invisible' : ''}`}>{time}</span>}
        </div>
      )}
      <div className={`flex gap-3 ${a ? 'mt-2' : ''}`}>
        {avatar && (
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full bg-orange font-display text-[1.2rem] font-bold text-night shadow-[0_3px_0_var(--color-orange-depth)]"
          >
            {avatar}
          </span>
        )}
        <div className="min-w-0 flex-1">
          {sender && <p className={`font-extrabold ${compact ? 'text-[0.98rem]' : 'text-[1.05rem]'}`}>{sender}</p>}
          <div className={`${sender ? 'mt-0.5' : ''} ${compact ? 'text-[1.02rem] leading-snug' : 'text-[1.12rem] leading-snug sm:text-[1.18rem]'}`}>{body}</div>
        </div>
      </div>
      {stamp && <div className="pointer-events-none absolute -top-3.5 -right-1.5 sm:-right-3">{stamp}</div>}
      {children && <div className="mt-3">{children}</div>}
    </article>
  )
}

/* ------------------------------------------------------------------ */

type PhoneFrameProps = {
  children?: ReactNode
  /** status-bar clock */
  time?: string
  /** a lock screen: big clock and date above the content */
  lockScreen?: { time: string; date: string }
  className?: string
  /** describes the phone for screen readers, e.g. "A phone's lock screen" */
  label?: string
  /** smallest height of the screen in px (default 420) */
  minHeight?: number
  /**
   * a fixed screen height in px: the phone is then the same size whatever it holds, and anything longer
   * scrolls inside the screen (under the status bar), like a real phone. Use one value for every step.
   */
  height?: number
}

/** A drawn phone (bezel, status bar, optional lock-screen clock) to hold MessageCards. Max 380 px wide. Dark wallpaper in dark mode. */
export function PhoneFrame({ children, time = '9:05', lockScreen, className = '', label, minHeight = 420, height }: PhoneFrameProps) {
  const lock = lockScreen && (
    <div className="relative mt-3 text-center" aria-hidden>
      <p className="text-[0.95rem] font-bold">{lockScreen.date}</p>
      <p className="font-display text-[3.6rem] leading-none font-semibold sm:text-[4.2rem]">{lockScreen.time}</p>
    </div>
  )
  return (
    <div className={`mx-auto w-full max-w-[380px] ${className}`} role={label ? 'group' : undefined} aria-label={label}>
      <div className="rounded-[46px] bg-[var(--ak-bezel)] p-2.5 shadow-[0_8px_0_var(--ak-bezel-depth)] dark:ring-2 dark:ring-line">
        <div
          className={`relative overflow-hidden rounded-[38px] bg-[var(--ak-wall)] text-[var(--ak-phone-ink)] ${height ? 'flex flex-col' : ''}`}
          style={height ? { height } : { minHeight }}
        >
          {/* wallpaper: two solid shapes, no gradients */}
          <span aria-hidden className="absolute -top-16 -right-20 size-64 rounded-full bg-[var(--ak-wall-a)]" />
          <span aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full bg-[var(--ak-wall-b)]" />
          <div className="relative flex items-center justify-between px-6 pt-3 text-[0.82rem] font-extrabold" aria-hidden>
            <span>{time}</span>
            <span className="h-[22px] w-[86px] rounded-full bg-[var(--ak-bezel)]" />
            <span className="flex items-center gap-1">
              <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
                <rect x="0" y="7" width="3" height="4" rx="1" />
                <rect x="4.5" y="5" width="3" height="6" rx="1" />
                <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
                <rect x="13.5" y="0" width="3" height="11" rx="1" />
              </svg>
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
                <rect x="0.75" y="0.75" width="21" height="10.5" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <rect x="2.5" y="2.5" width="14" height="7" rx="1.6" fill="currentColor" />
                <rect x="23" y="4" width="1.6" height="4" rx="0.8" fill="currentColor" />
              </svg>
            </span>
          </div>
          {height ? (
            // the screen scrolls; it can take focus so keyboard users can scroll it too
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            <div className="ak-scroll-y relative min-h-0 flex-1 overflow-y-auto overscroll-contain" tabIndex={0} role="region" aria-label={label ? `${label}, scrollable` : 'Phone screen, scrollable'}>
              {lock}
              <div className="px-3 pt-4 pb-8">{children}</div>
            </div>
          ) : (
            <>
              {lock}
              <div className="relative px-3 pt-4 pb-8">{children}</div>
            </>
          )}
          <span aria-hidden className="absolute bottom-2 left-1/2 h-[5px] w-28 -translate-x-1/2 rounded-full bg-current opacity-60" />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

/** A "New message" pill with a ring that pings, for the moment something arrives. */
export function Ping({ children = 'New message' }: { children?: ReactNode }) {
  return (
    <span className="relative inline-flex items-center gap-2 rounded-full bg-night px-3 py-1 text-[0.8rem] font-extrabold tracking-wide text-white uppercase shadow-[0_3px_0_var(--color-night-depth)] dark:bg-cream dark:text-night dark:shadow-[0_3px_0_#000]">
      <span className="relative grid size-2.5 place-items-center">
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-orange"
          initial={{ scale: 1, opacity: 0.9 }}
          animate={{ scale: 3.2, opacity: 0 }}
          transition={{ duration: 0.9, repeat: 2, ease: 'easeOut' }}
        />
        <span className="relative size-2.5 rounded-full bg-orange" />
      </span>
      {children}
    </span>
  )
}
