import { useEffect, useState } from 'react'
import { site } from '../../config'

function nextRelease(now: Date) {
  const d = new Date(now)
  d.setHours(site.releaseHour, 0, 0, 0)
  const add = (6 - d.getDay() + 7) % 7 // 6 = Saturday
  d.setDate(d.getDate() + add)
  if (d <= now) d.setDate(d.getDate() + 7)
  return d
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

/** "New episode in 02 days 14 hours": the Story countdown from the guide. */
export function Countdown({ withSeconds = false, className = '' }: { withSeconds?: boolean; className?: string }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const p = parts(nextRelease(now).getTime() - now.getTime())
  const cells: [number, string][] = [
    [p.days, 'days'],
    [p.hours, 'hours'],
    [p.minutes, 'mins'],
  ]
  if (withSeconds) cells.push([p.seconds, 'secs'])
  return (
    <div className={`flex gap-2.5 sm:gap-3 ${className}`} role="timer" aria-label={`New episode in ${p.days} days ${p.hours} hours ${p.minutes} minutes`}>
      {cells.map(([v, l]) => (
        <div key={l} className="grid min-w-[4.25rem] place-items-center rounded-[14px] bg-orange px-3 py-2.5 text-night sm:min-w-[5rem]" style={{ boxShadow: '0 5px 0 #D9530A' }}>
          <span className="font-display text-[1.9rem] font-bold leading-none tabular-nums sm:text-[2.3rem]">{String(v).padStart(2, '0')}</span>
          <span className="mt-1 text-xs font-extrabold">{l}</span>
        </div>
      ))}
    </div>
  )
}
