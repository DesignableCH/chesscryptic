import { useState } from 'react'
import { getDailyPuzzle, CATEGORY_LABELS, CATEGORY_COLORS } from '../data/puzzles'
import { getStreak, getTodayResult } from '../data/progress'
import { isMember, toggleMembership } from '../data/membership'
import { cycleTheme, getTheme, THEME_LABELS } from '../data/theme'
import PuzzleBoard from './PuzzleBoard'
import PastPuzzleRow from './PastPuzzleRow'
export default function HubScreen({ onPlay, onPlayPuzzle, onGuide }) {
  const { puzzle, puzzleNumber } = getDailyPuzzle()
  const categoryLabel = CATEGORY_LABELS[puzzle.category] || puzzle.category
  const streak = getStreak()
  const todayResult = getTodayResult()
  const alreadySolved = todayResult && todayResult.puzzleId === puzzle.id

  const [theme, setThemeState] = useState(getTheme)
  const [member, setMember] = useState(isMember)

  const today = new Date()
  const dateStr = today.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const catColor = CATEGORY_COLORS[puzzle.category]

  function handleCycleTheme() {
    const next = cycleTheme()
    setThemeState(next)
  }

  function handleToggleMember() {
    const next = toggleMembership()
    setMember(next)
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center px-4 py-8">
      <div className="flex flex-col items-center gap-8 w-full max-w-md flex-1">
        <header className="w-full flex items-center justify-between pt-4">
          <div className="w-10" />
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
            Chess Cryptic
          </h1>
          <button
            onClick={handleCycleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            title={THEME_LABELS[theme]}
            aria-label="Switch theme"
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </header>

        <div className="w-full bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border)] animate-fade-in" style={{ boxShadow: 'var(--card-shadow)' }}>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Today&apos;s puzzle
          </h2>
          <p className="text-[var(--text-muted)] text-xs mb-4">
            {dateStr} &middot; Puzzle #{puzzleNumber}
          </p>

          <div className="relative w-full max-w-[280px] mx-auto mb-4 pointer-events-none">
            <PuzzleBoard
              fen={puzzle.fen}
              squareStyles={{}}
              onSquareClick={() => {}}
              boardOrientation={puzzle.orientation || 'white'}
              hideNotation={puzzle.type === 'vision'}
              showPieces={puzzle.type !== 'vision'}
            />
          </div>

          <button
            onClick={onPlay}
            className="w-full py-3 px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold text-lg transition-colors"
          >
            Play
          </button>
        </div>

        <div className="w-full max-w-md text-center">
          {streak > 0 ? (
            <p className="text-[var(--accent)] font-bold italic text-sm">
              {streak === 1
                ? "You're starting a new streak!"
                : `You're on a ${streak}-day streak!`}
            </p>
          ) : (
            <p className="text-[var(--text-muted)] font-bold italic text-sm">
              Start your streak today
            </p>
          )}
        </div>

        <PastPuzzleRow onPlayPuzzle={onPlayPuzzle} />

        <div className="w-full max-w-md space-y-3 mt-auto pt-4">
          <button
            onClick={onGuide}
            className="w-full flex items-center gap-3 bg-[var(--bg-card)] rounded-xl px-5 py-4 border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
            style={{ boxShadow: 'var(--card-shadow)' }}
          >
            <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[var(--bg-card-dim)] text-[var(--accent)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </span>
            <div className="flex-1 text-left">
              <span className="text-[var(--text-primary)] text-sm font-semibold block">
                How to Play
              </span>
              <span className="text-[var(--text-muted)] text-xs">
                Learn the basics of chess vision
              </span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-muted)] shrink-0">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <footer className="w-full flex items-center justify-between text-[var(--text-faint)] text-xs pb-4">
          <span>&copy; 2026 Chess Cryptic</span>
          <button
            onClick={handleToggleMember}
            className="hover:text-[var(--text-muted)] transition-colors"
          >
            {member ? 'member \u2713' : 'dev: unlock member'}
          </button>
        </footer>
      </div>
    </div>
  )
}
