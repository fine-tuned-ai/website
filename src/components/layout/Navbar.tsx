import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../../config'
import { useTheme } from '../../theme/theme'
import { episodePath, latestEpisode } from '../../episodes'
import { Logo } from '../brand/Logo'
import { ArrowRight, Cross, Flask, Menu, Play } from '../ui/icons'
import { navLinks } from './nav'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const last = useRef(0)
  const { pathname } = useLocation()
  const latest = latestEpisode()
  const { theme } = useTheme()
  const dark = theme === 'dark'

  // Close the menu and show the bar again whenever the page changes.
  const [shownPath, setShownPath] = useState(pathname)
  if (shownPath !== pathname) {
    setShownPath(pathname)
    setOpen(false)
    setHidden(false)
  }

  // Hide on scroll down, show on scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = last.current
    last.current = y
    setScrolled(y > 12)
    if (open) return
    if (y > 160 && y > prev + 4) setHidden(true)
    else if (y < prev - 4 || y < 160) setHidden(false)
  })

  // While the menu is open: lock page scroll, close on Escape, and keep Tab inside the menu
  // (its links plus the close button). When it closes, focus goes back to the menu button.
  const menuButton = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) menuButton.current?.focus({ preventScroll: true })
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const panel = document.getElementById('mobile-menu')
      const items = [menuButton.current, ...(panel ? Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) : [])].filter(
        (el): el is HTMLElement => !!el,
      )
      if (items.length === 0) return
      const at = items.indexOf(document.activeElement as HTMLElement)
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === -1 || at === items.length - 1 ? 0 : at + 1
      e.preventDefault()
      items[next].focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Close the overlay if the viewport grows past the breakpoint where the full nav shows.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-xl bg-orange px-4 py-2 font-extrabold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <motion.header
        onFocusCapture={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]"
        animate={{ y: hidden ? '-120%' : '0%' }}
        transition={{ type: 'spring', stiffness: 380, damping: 36 }}
      >
        <div className="container-ft">
          <nav
            aria-label="Main"
            className="flex h-[66px] items-center justify-between gap-2 rounded-[22px] border-2 border-line bg-surface pl-3.5 pr-2.5 transition-shadow sm:h-[78px] sm:gap-3 sm:pl-5 sm:pr-3"
            style={{ boxShadow: scrolled || open ? '0 6px 0 var(--color-depth)' : dark ? '0 6px 0 #0E0D22' : '0 6px 0 rgba(29,27,58,0.18)' }}
          >
            <Link to="/" className="shrink-0 rounded-xl" aria-label="finetuned, home">
              <Logo tone={dark ? 'night' : 'light'} height={40} className="hidden sm:block" />
              <Logo tone={dark ? 'night' : 'light'} height={34} className="hidden min-[380px]:block sm:hidden" />
              <Logo tone={dark ? 'night' : 'light'} height={29} className="min-[380px]:hidden" />
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className="relative block rounded-xl px-3.5 py-2 text-[1.02rem] font-extrabold lg:px-4">
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded-xl bg-orange"
                            style={{ boxShadow: '0 4px 0 var(--color-orange-depth)' }}
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className={`relative transition-colors ${isActive ? 'text-night' : 'text-ink hover:text-accent-text'}`}>{l.label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <ThemeToggle />
              {latest && (
                <Link to={episodePath(latest)} className="btn btn-sm hidden lg:inline-flex">
                  <Play size={15} /> Latest episode
                </Link>
              )}
              <button
                ref={menuButton}
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="grid size-11 place-items-center rounded-[14px] bg-night text-white active:translate-y-[2px] md:hidden dark:bg-cream dark:text-night"
                style={{ boxShadow: dark ? '0 4px 0 #CDBBA8' : '0 4px 0 var(--color-night-depth)' }}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={open ? 'x' : 'm'}
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {open ? <Cross size={22} /> : <Menu size={22} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} latestPath={latest ? episodePath(latest) : undefined} />}</AnimatePresence>
    </>
  )
}

function MobileMenu({ onClose, latestPath }: { onClose: () => void; latestPath?: string }) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    panel.current?.querySelector<HTMLElement>('a')?.focus()
  }, [])
  return (
    <motion.div
      id="mobile-menu"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-orange text-white md:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 3rem)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 3rem)', transition: { duration: 0.32, ease: [0.64, 0, 0.78, 0] } }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-ft flex min-h-full flex-1 flex-col pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(64px+2.5rem)] landscape:pt-[calc(64px+1.5rem)]">
        <ul className="grid gap-1">
          {[{ to: '/', label: 'Home' }, ...navLinks].map((l, i) => (
            <motion.li
              key={l.to}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.12 + i * 0.05, type: 'spring', stiffness: 220, damping: 20 }}
            >
              <NavLink
                to={l.to}
                end={l.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-2xl px-2 py-2 font-display text-[clamp(2rem,9vw,3.25rem)] font-bold leading-[1.1] ${
                    isActive ? 'text-night' : 'text-raised'
                  }`
                }
              >
                {l.label}
                <ArrowRight size={30} className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100" />
              </NavLink>
            </motion.li>
          ))}
        </ul>

        <motion.div className="mt-auto pt-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.4 }}>
          <p className="mb-4 font-display text-[1.6rem] font-bold leading-tight text-night">{site.tagline}</p>
          {latestPath && (
            <Link to={latestPath} onClick={onClose} className="btn btn-night btn-lg w-full sm:w-auto">
              <Flask size={20} /> Try the latest activity
            </Link>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
