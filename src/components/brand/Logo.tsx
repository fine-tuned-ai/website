import lockup from '../../assets/brand/lockup.svg'
import lockupOnNight from '../../assets/brand/lockup-on-night.svg'
import lockupOnOrange from '../../assets/brand/lockup-on-orange.svg'

const files = { light: lockup, night: lockupOnNight, orange: lockupOnOrange } as const

/**
 * The finetuned lockup (mark + wordmark), straight from brand-kit/02-logo/svg.
 * Pick the tone that matches the background. Never redraw, recolour, stretch or rotate it.
 */
export function Logo({ tone = 'light', height = 40, className = '' }: { tone?: keyof typeof files; height?: number; className?: string }) {
  return <img src={files[tone]} alt="finetuned" height={height} style={{ height, width: 'auto' }} className={className} draggable={false} />
}
