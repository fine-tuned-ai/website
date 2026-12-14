import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Noise } from '../components/characters/Noise'
import { ArrowRight } from '../components/ui/icons'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="container-ft grid min-h-[80vh] items-center gap-10 pb-10 pt-[calc(64px+3rem)] md:grid-cols-[1fr_auto]">
      <div>
        <span className="tag">Error 404</span>
        <h1 className="mt-5 text-display">
          This page got lost in <span className="text-accent-text">bad data.</span>
        </h1>
        <p className="mt-5 max-w-lg text-[1.15rem] font-semibold text-ink-muted">Noise has been up to something. Don’t worry: Noise never wins. Let’s get you back on track.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-lg">
            Back to home
          </Link>
          <Link to="/try-it" className="btn btn-outline btn-lg">
            Try an experiment <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <motion.div className="mx-auto" initial={{ x: 80, opacity: 0, rotate: 10 }} animate={{ x: 0, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }}>
        <div className="bob">
          <Noise mood="smug" size={260} />
        </div>
      </motion.div>
    </section>
  )
}
