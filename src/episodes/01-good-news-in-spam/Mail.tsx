import type { ReactNode } from 'react'
import { icons } from '../../activity-kit'
import { FOLDER, type Folder } from './content'

/** One phone size for every step (screen height in px; the width fills the card up to 380 px). Longer content scrolls inside. */
export const PHONE_HEIGHT = 560

/** The top of the drawn mail app inside the phone: the folder's name and how many messages are in it. */
export function MailBar({ folder, count, children }: { folder: Folder; count?: number; children?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 px-1">
      <span aria-hidden className="grid size-8 place-items-center rounded-[10px] bg-[var(--ak-card)] text-[var(--ak-card-ink)] ring-2 ring-[var(--ak-card-line)]">
        {folder === 'spam' ? <icons.IconBin size={17} /> : <icons.IconInbox size={17} />}
      </span>
      <span className="font-display text-[1.3rem] leading-none font-bold">{FOLDER[folder]}</span>
      {count !== undefined && <span className="text-[0.95rem] font-extrabold opacity-70">{count}</span>}
      {children && <span className="ml-auto">{children}</span>}
    </div>
  )
}

/** One message as a row in the mail app: a light card, compact, never cut off. */
export function MailRow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[16px] border-2 border-[var(--ak-card-line)] bg-[var(--ak-card)] px-3.5 py-2.5 text-[0.98rem] leading-snug font-semibold text-[var(--ak-card-ink)] shadow-[0_3px_0_var(--ak-card-depth)] ${className}`}
    >
      {children}
    </div>
  )
}

/** A mail-app row: the sender's initial in a circle, the message, and the time on the right. */
export function MailItem({ text, time }: { text: string; time: string }) {
  return (
    <MailRow className="flex gap-2.5 !px-3">
      <span aria-hidden className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[var(--ak-stage)] font-display text-[0.95rem] font-bold text-[var(--ak-card-muted)] ring-2 ring-[var(--ak-card-line)]">
        {text.charAt(0)}
      </span>
      <span className="min-w-0 flex-1">{text}</span>
      <span className="shrink-0 pt-0.5 text-[0.75rem] font-bold text-[var(--ak-card-muted)]">{time}</span>
    </MailRow>
  )
}
