import { motion } from 'framer-motion'
import { useTheme } from '../../theme/ThemeProvider'
import { Moon, Sun } from '../ui/icons'

/** Chunky raised switch: sun for light, moon for dark. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative h-11 w-[4.6rem] shrink-0 rounded-[14px] border-2 border-line bg-surface-2 transition-colors active:translate-y-[2px] ${className}`}
      style={{ boxShadow: '0 4px 0 var(--depth)' }}
    >
      <motion.span
        className="absolute top-[3px] grid size-[34px] place-items-center rounded-[10px]"
        style={{ background: dark ? '#FFF4EA' : '#FF6B1A', color: '#1D1B3A', boxShadow: `0 3px 0 ${dark ? '#CDBBA8' : '#D9530A'}` }}
        animate={{ left: dark ? 'calc(100% - 37px)' : '3px', rotate: dark ? 360 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      >
        {dark ? <Moon size={18} /> : <Sun size={18} />}
      </motion.span>
    </button>
  )
}
