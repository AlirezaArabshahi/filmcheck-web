'use client'

import { useLibrary } from '../../context/LibraryProvider'
import { useSession } from '../../context/SessionProvider'
import type { Episode } from '../../data/types'
import { formatDate } from '../../lib/dates'
import shared from '../../styles/shared.module.css'
import styles from './EpisodeList.module.css'

export default function EpisodeList({ episodes }: { episodes: Episode[] }) {
  const { loggedIn } = useSession()
  const { state, toggle, markEpisodesWatched } = useLibrary()
  if (episodes.length === 0) return <p>قسمتی یافت نشد</p>

  const seasons = Map.groupBy(episodes, (episode) => episode.seasonNumber)

  return (
    <>
      {!loggedIn && <p>برای علامت‌گذاری قسمت‌های دیده‌شده وارد شوید</p>}
      {[...seasons].sort(([first], [second]) => first - second).map(([season, entries]) => (
        <div key={season} className={styles.season}>
          <details open>
            <summary>فصل {season.toLocaleString('fa-IR')}</summary>
            <ol>
              {entries.toSorted((a, b) => a.episodeNumber - b.episodeNumber).map((episode) => (
                <li key={episode.id} value={episode.episodeNumber}>
                  <label className={styles.episode}>
                    <bdi>{episode.title}</bdi>
                    <time dateTime={episode.airDate}>{formatDate(episode.airDate)}</time>
                    <input
                      type="checkbox"
                      checked={loggedIn && state.watchedEpisodes.includes(episode.id)}
                      disabled={!loggedIn}
                      aria-label={`علامت‌گذاری قسمت ${episode.title} به عنوان دیده‌شده`}
                      onChange={() => toggle('watchedEpisodes', episode.id)}
                    />
                  </label>
                </li>
              ))}
            </ol>
          </details>
          <button
            type="button"
            className={shared.button}
            disabled={!loggedIn || entries.every(({ id }) => state.watchedEpisodes.includes(id))}
            onClick={() => markEpisodesWatched(entries.map(({ id }) => id))}
          >
            علامت‌گذاری کل فصل
          </button>
        </div>
      ))}
    </>
  )
}
