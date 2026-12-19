import { Tuni, type TuniMood } from '../brand/Tuni'

/**
 * Tuni on a round light "stage", so the ink outline stays readable on any background (Night included).
 * `size` is the disc's diameter in px; Tuni fills about three quarters of it.
 */
export function TuniStage({ mood = 'happy', size = 120, className = '', label }: { mood?: TuniMood; size?: number; className?: string; label?: string }) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-full bg-orange-soft dark:bg-cream ${className}`} style={{ width: size, height: size }}>
      <Tuni mood={mood} size={Math.round(size * 0.7)} label={label} />
    </span>
  )
}
