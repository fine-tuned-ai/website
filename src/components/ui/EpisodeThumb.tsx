import type { Episode } from '../../data/episodes'
import { seasonByNumber } from '../../data/seasons'
import { Arch } from './Arch'
import { VerdictChip } from './VerdictChip'

const MiniMark = ({ color = '#fff' }: { color?: string }) => (
  <svg viewBox="12 26 80 38" className="h-auto w-[9%]" aria-hidden>
    <path d="M17 52.5 C19.5 46 21 39.5 23.6 39.5 C26.6 39.5 25.8 57 28.6 57 C31.2 57 30.2 41 32.4 41 C34.8 41 34.6 54.5 37 54.5 C40.4 54.5 42.2 32 49.6 32 C57.6 32 61.6 58.6 70.4 58.6 C76.8 58.6 80.4 49 82.4 42" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="82.4" cy="40.8" r="7.6" fill={color} />
    <circle cx="82.4" cy="40.8" r="4.2" fill="#1D1B3A" />
  </svg>
)

/**
 * Thumbnail. If the guide has a cinematic illustration we use it; otherwise we build
 * the flat thumbnail: season colour, one huge word, the AI's verdict chip, a face in the arch.
 */
export function EpisodeThumb({ episode, className = '', eager = false }: { episode: Episode; className?: string; eager?: boolean }) {
  const season = seasonByNumber(episode.season)

  if (episode.image) {
    return (
      <div className={`relative aspect-video overflow-hidden bg-cinema ${className}`}>
        <img
          src={episode.image}
          alt={`Thumbnail: ${episode.title}`}
          className="ft-thumb-img h-full w-full object-cover"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width={1280}
          height={720}
        />
      </div>
    )
  }

  const lines = episode.word.split(' ')
  const lighter = season.n === 7 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.3)'
  return (
    <div className={`@container relative aspect-video overflow-hidden ${className}`} style={{ background: season.color }} role="img" aria-label={`Thumbnail: ${episode.title}`}>
      <div className="absolute right-[4%] top-[6%]">
        <MiniMark />
      </div>
      <Arch tint={lighter} person="rgba(255,255,255,0.7)" className="absolute bottom-0 right-[-3%] h-[86%] w-[42%]" />
      <div className="absolute inset-0 flex flex-col justify-between p-[4.5%]">
        <span className="tag tag-white self-start" style={{ fontSize: 'max(10px, 3.2cqw)' }}>
          EP {episode.ep}
        </span>
        <div className="font-display font-bold uppercase leading-[0.9] text-white" style={{ fontSize: '13.5cqw', textShadow: '0 0.07em 0 #1D1B3A', letterSpacing: '-0.01em' }}>
          {lines.slice(0, 3).map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </div>
        <div style={{ fontSize: 'max(9px, 3.6cqw)' }} className="self-start">
          {(episode.verdict || episode.chip) && (
            <span
              className="inline-flex items-center gap-[0.35em] rounded-[0.55em] bg-white px-[0.7em] py-[0.35em] font-extrabold text-night"
              style={{ boxShadow: '0 0.25em 0 #1D1B3A' }}
            >
              {episode.verdict && (
                <span aria-hidden className={episode.verdict.right ? 'text-verdict-right' : 'text-verdict-wrong'}>
                  {episode.verdict.right ? '✓' : '✗'}
                </span>
              )}
              {episode.verdict?.text ?? episode.chip}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export { VerdictChip }
