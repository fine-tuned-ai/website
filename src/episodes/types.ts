/**
 * What the site knows about an episode.
 *
 * Each episode lives in its own folder, src/episodes/NN-slug/, made by the /activity skill in the video-engine repo:
 *   source.json   facts copied from the episode's records (number, title, idea, activity name...). Written by
 *                 `activity.mjs init|sync`; don't edit by hand, run sync instead.
 *   thumbnail.jpg the picked YouTube thumbnail, 1280 px wide (written by init|sync).
 *   episode.ts    the words written for the site: summary, the activity's one-line pitch, time and what you need.
 *   Activity.tsx  the interactive activity, built with src/activity-kit.
 * The site finds every folder on its own (src/episodes/index.ts); nothing else needs editing.
 */
export type EpisodeSource = {
  number: number
  /** folder name, e.g. "01-good-news-in-spam" */
  slug: string
  season: number
  /** the picked YouTube title */
  title: string
  /** the one sentence a viewer should be able to say after watching */
  idea: string
  activity: { name: string }
  /** YouTube video id once the episode is published, else "" */
  youtubeId: string
  synced: { from: string; at: string }
}

export type EpisodeWords = {
  /** 1–2 sentences that make someone want to watch: the story's hook, not a spoiler */
  summary: string
  activity: {
    /** one line: what you'll do and the surprise in it */
    pitch: string
    /** honest time to finish, in minutes */
    minutes: number
    /** what you need, e.g. "Just this page" */
    needs: string
  }
  /** imported thumbnail.jpg, if the episode has one */
  thumbnail?: string
  /** the idea as the site shows it, spoken to the visitor ("the AI in things you use…"); defaults to source.idea */
  idea?: string
}

export type Episode = Omit<EpisodeSource, 'activity' | 'synced'> & {
  summary: string
  thumbnail?: string
  activity: EpisodeWords['activity'] & { name: string }
}

export function defineEpisode(source: EpisodeSource, words: EpisodeWords): Episode {
  return {
    number: source.number,
    slug: source.slug,
    season: source.season,
    title: source.title,
    idea: words.idea ?? source.idea,
    youtubeId: source.youtubeId,
    summary: words.summary,
    thumbnail: words.thumbnail,
    activity: { name: source.activity.name, ...words.activity },
  }
}
