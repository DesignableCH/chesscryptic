import { getAllUnlockedPuzzles, CATEGORY_LABELS, CATEGORY_COLORS } from '../data/puzzles'
import { getResultForDate } from '../data/progress'
import { isMember } from '../data/membership'

export default function PuzzleTimeline({ onPlayPuzzle }) {
  const unlocked = getAllUnlockedPuzzles()
  const reversed = [...unlocked].reverse()
  const member = isMember()

  return (
    <div className="w-full max-w-md">
      <h3 className="text-[var(--text-secondary)] text-sm font-semibold tracking-wide uppercase mb-3">
        Puzzle Archive
      </h3>
      <div className="space-y-2">
        {reversed.map((entry) => {
          const result = getResultForDate(entry.dateKey)
          const solved = !!result
          const canPlay = entry.isToday || member
          const p = entry.puzzle
          const catColor = CATEGORY_COLORS[p.category]

          return (
            <button
              key={entry.dateKey}
              onClick={() => canPlay && onPlayPuzzle(entry.dateKey)}
              disabled={!canPlay}
              className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                canPlay
                  ? solved
                    ? 'bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border-[var(--border)] hover:border-[var(--border-accent)] cursor-pointer border-l-[3px]'
                    : 'bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border-[var(--border)] hover:border-[var(--border-accent)] cursor-pointer'
                  : 'bg-[var(--bg-card-dim)] border-[var(--border)] opacity-50 cursor-not-allowed'
              }`}
              style={solved && canPlay ? { borderLeftColor: 'var(--correct)' } : undefined}
            >
              <div className="flex flex-col items-center w-14 shrink-0">
                <span className="text-[10px] font-semibold text-[var(--text-muted)] uppercase">
                  {entry.label}
                </span>
                <span className="text-xs text-[var(--text-faint)]">
                  #{entry.puzzleNumber}
                </span>
                <span className="text-[10px] text-[var(--text-faint)]">
                  {new Date(entry.dateKey + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-[var(--text-primary)] truncate">
                  {p.hint}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {p.category && catColor && (
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: catColor.bg,
                      color: catColor.text,
                      borderColor: catColor.border,
                    }}
                  >
                    {CATEGORY_LABELS[p.category]}
                  </span>
                )}
                {solved && (
                  <span className="text-[var(--correct)] text-base font-bold">&#10003;</span>
                )}
                {!canPlay && (
                  <span className="text-[var(--text-faint)] text-sm">&#128274;</span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
