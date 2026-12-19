import { useState } from 'react'
import { hasLink, site } from '../../config'
import type { Episode } from '../../episodes'
import { EpisodeThumb } from './EpisodeBits'
import { Play, YouTube } from './icons'

/**
 * The episode's video. Nothing loads from YouTube until the visitor presses play;
 * then it plays in YouTube's privacy-enhanced mode (youtube-nocookie.com).
 * Before the episode is on YouTube, the thumbnail says so.
 */
export function EpisodeVideo({ episode }: { episode: Episode }) {
  const [playing, setPlaying] = useState(false)
  // A white frame so the thumbnail's own dark edges never melt into a dark page.
  const frame = 'relative overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_8px_0_var(--color-depth)]'

  if (!episode.youtubeId) {
    return (
      <div>
        {/* Nothing sits on the art: the status goes under it. */}
        <div className={frame}>
          <EpisodeThumb episode={episode} />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-[12px] bg-white px-4 py-2.5 font-extrabold text-night shadow-[0_4px_0_rgba(29,27,58,0.35)]">
            <YouTube size={20} className="text-orange-depth" /> Coming soon to YouTube
          </span>
          {hasLink(site.links.youtube) && (
            <a href={site.links.youtube} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
              <YouTube size={18} /> Visit our YouTube channel
            </a>
          )}
        </div>
      </div>
    )
  }

  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(episode.youtubeId)}?rel=0&autoplay=1`
  return (
    <div>
      <div className={`${frame} aspect-video bg-night`}>
        {playing ? (
          <iframe
            src={src}
            title={`Episode ${episode.number}: ${episode.title}`}
            className="absolute inset-0 size-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block size-full" aria-label={`Play episode ${episode.number}: ${episode.title}`}>
            <EpisodeThumb episode={episode} className="size-full" imgClassName="transition-transform duration-500 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-[76px] place-items-center rounded-full bg-orange text-night shadow-[0_6px_0_var(--color-orange-depth)] transition-transform duration-200 group-hover:scale-110 group-active:translate-y-1 sm:size-24">
                <Play size={38} className="translate-x-[2px]" />
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-4 text-sm font-semibold opacity-75">Plays from YouTube only when you press play.</p>
    </div>
  )
}
