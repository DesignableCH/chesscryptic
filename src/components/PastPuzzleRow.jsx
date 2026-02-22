import { getPastPuzzles } from '../data/puzzles'
import { getResultForDate } from '../data/progress'
import { isMember } from '../data/membership'

export default function PastPuzzleRow({ onPlayPuzzle }) {
  const past = getPastPuzzles(5)
  const member = isMember()

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[var(--text-secondary)] text-sm font-semibold tracking-wide uppercase">
          Recent
        </h3>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {past.map((entry) => {
          const result = getResultForDate(entry.dateKey)
          const solved = !!result
          const canPlay = entry.isToday || member

          return (
            <button
              key={entry.dateKey}
              onClick={() => canPlay && onPlayPuzzle?.(entry.dateKey)}
              disabled={!canPlay}
              className={`flex-shrink-0 w-20 rounded-xl border p-3 text-center transition-colors ${
                canPlay
                  ? entry.isToday
                    ? 'border-[var(--border-accent)] bg-[var(--bg-card)] cursor-pointer hover:border-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg-card-dim)] cursor-pointer hover:border-[var(--border-accent)]'
                  : 'border-[var(--border)] bg-[var(--bg-card-dim)] opacity-50 cursor-not-allowed'
              }`}
            >
              <div
                className={`w-8 h-8 mx-auto mb-2 rounded-lg flex items-center justify-center text-sm ${
                  solved
                    ? 'bg-[var(--correct-glow)] text-[var(--correct)]'
                    : entry.isToday
                      ? 'bg-[var(--accent-glow)] text-[var(--accent)]'
                      : 'bg-[var(--bg-card-dim)] text-[var(--text-muted)]'
                }`}
              >
                {solved ? '\u2713' : canPlay ? '\u265A' : '\u{1F512}'}
              </div>
              <p
                className={`text-xs font-medium ${entry.isToday ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}
              >
                {entry.label}
              </p>
              <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                {new Date(entry.dateKey + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
