import { AnimatePresence, motion } from 'framer-motion'
import { Component, Suspense, useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { TuniStage } from '../ui/TuniStage'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/**
 * Scrolls to the top on navigation, or to a #hash once that element is on the page.
 * Pages load lazily and animate in, so it waits until the target exists and has stopped moving
 * (content above it has settled) before scrolling. Honours reduced motion.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const id = hash ? decodeURIComponent(hash.slice(1)) : ''
    const here = id ? document.getElementById(id) : null
    if (!here) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    if (!id) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const started = performance.now()
    let raf = 0
    let lastTop = Number.NaN
    let still = 0
    const stop = () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
      window.removeEventListener('keydown', stop)
    }
    // If the visitor starts scrolling themselves, stop waiting.
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    window.addEventListener('keydown', stop)

    const tick = () => {
      const el = document.getElementById(id)
      const timedOut = performance.now() - started > 4000
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY
        const loading = !!document.querySelector('main [aria-busy="true"]')
        still = !loading && Math.abs(top - lastTop) < 1 ? still + 1 : 0
        lastTop = top
        if (still >= 8 || timedOut) {
          stop()
          el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
          return
        }
      } else if (timedOut) {
        stop()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return stop
  }, [pathname, hash])
  return null
}

function PageLoader() {
  return <div className="min-h-[70vh]" aria-busy="true" />
}

/** A part of the site that wasn't downloaded (the site was updated since the page opened, or the connection dropped). */
const isChunkError = (e: unknown) =>
  e instanceof Error && (e.name === 'ChunkLoadError' || /dynamically imported module|module script failed|loading (css )?chunk/i.test(e.message))

/** If a page fails to load or crashes, say so kindly with a way out, instead of a blank screen. Reset per page. */
class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean; chunk: boolean }> {
  state = { failed: false, chunk: false }
  static getDerivedStateFromError(error: unknown) {
    return { failed: true, chunk: isChunkError(error) }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="container-ft pb-20 pt-[calc(78px+4rem)]">
        <div role="alert" className="card mx-auto flex max-w-xl flex-col items-center px-6 py-12 text-center sm:py-16">
          <TuniStage mood="confused" size={150} />
          <h1 className="mt-6 text-h2">Something didn't load.</h1>
          <p className="mt-3 max-w-md text-[1.1rem] font-bold text-ink-muted">
            {this.state.chunk ? 'The site was probably just updated. Reloading the page fixes it.' : 'Reloading the page usually fixes it.'}
          </p>
          <button type="button" className="btn btn-lg mt-7" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      </div>
    )
  }
}

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()
  return (
    <>
      <ScrollManager />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-[70vh]"
        >
          <PageBoundary>
            <Suspense fallback={<PageLoader />}>{children}</Suspense>
          </PageBoundary>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  )
}
