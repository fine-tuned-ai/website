import confused from '../../assets/brand/tuni-confused.svg'
import happy from '../../assets/brand/tuni-happy.svg'
import learning from '../../assets/brand/tuni-learning.svg'
import proud from '../../assets/brand/tuni-proud.svg'
import wrong from '../../assets/brand/tuni-wrong.svg'

const moods = { happy, learning, confused, wrong, proud } as const
export type TuniMood = keyof typeof moods

/**
 * Tuni, the finetuned mascot, from brand-kit/05-mascot. Tuni plays "the AI" when an idea needs one on screen,
 * and never speaks. Decorative by default; pass `label` when the picture carries meaning.
 */
export function Tuni({ mood = 'happy', size = 160, className = '', label }: { mood?: TuniMood; size?: number; className?: string; label?: string }) {
  return (
    <img
      src={moods[mood]}
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      width={size}
      height={size * 1.2}
      style={{ width: size, height: 'auto' }}
      className={className}
      draggable={false}
    />
  )
}
