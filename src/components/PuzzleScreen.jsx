import { useState, useCallback, useEffect } from 'react'
import { Chess } from 'chess.js'
import { getDailyPuzzle, getAllUnlockedPuzzles, CATEGORY_LABELS, CATEGORY_COLORS } from '../data/puzzles'
import { getTodayResult, saveTodayResult, saveResultForDate, getResultForDate, getStreak } from '../data/progress'
import { isMember } from '../data/membership'
import PuzzleBoard from './PuzzleBoard'
import HintCard from './HintCard'
import ResultCard from './ResultCard'
import PuzzleTimeline from './PuzzleTimeline'

const VISION_FEN = '4k3/8/8/8/8/8/8/4K3 w - - 0 1'

function formatShortDate(dateKey) {
  return new Date(dateKey + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function PuzzleScreen({ dateKey, onBack, onNavigate }) {
  const daily = getDailyPuzzle()
  const member = isMember()

  const unlocked = getAllUnlockedPuzzles()
  const currentIndex = dateKey
    ? unlocked.findIndex((e) => e.dateKey === dateKey)
    : unlocked.findIndex((e) => e.isToday)
  const entry = unlocked[currentIndex]
  const isDaily = !dateKey || entry?.isToday
  const puzzle = entry?.puzzle ?? daily.puzzle
  const puzzleNumber = entry?.puzzleNumber ?? daily.puzzleNumber
  const categoryLabel = CATEGORY_LABELS[puzzle?.category] || puzzle?.category
  const categoryColor = CATEGORY_COLORS[puzzle?.category]

  const hasPrev = member && currentIndex > 0
  const hasNext = member && currentIndex < unlocked.length - 1

  const puzzleDate = entry
    ? new Date(entry.dateKey + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : ''

  const [game, setGame] = useState(() => new Chess(puzzle.type === 'vision' ? VISION_FEN : puzzle.fen))
  const [solved, setSolved] = useState(false)
  const [savedToProgress, setSavedToProgress] = useState(false)
  const [previouslySolved, setPreviouslySolved] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [squareStyles, setSquareStyles] = useState({})
  const [wrongSquare, setWrongSquare] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [savedAttempts, setSavedAttempts] = useState(null)
  const [streak, setStreak] = useState(() => getStreak())

  useEffect(() => {
    setGame(new Chess(puzzle.type === 'vision' ? VISION_FEN : puzzle.fen))
    setSolved(false)
    setSavedToProgress(false)
    setPreviouslySolved(false)
    setAttempts(0)
    setSquareStyles({})
    setWrongSquare(false)
    setShowExplanation(false)
    setSavedAttempts(null)

    if (isDaily) {
      const saved = getTodayResult()
      if (saved && saved.puzzleId === puzzle.id) {
        setPreviouslySolved(true)
        setSavedToProgress(true)
        setSavedAttempts(saved.attempts)
      }
    } else if (entry) {
      const result = getResultForDate(entry.dateKey)
      if (result) {
        setPreviouslySolved(true)
        setSavedAttempts(result.attempts)
      }
    }
  }, [entry?.dateKey, puzzle.fen, puzzle.target, isDaily])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'ArrowLeft') {
        if (hasPrev) onNavigate(unlocked[currentIndex - 1].dateKey)
      } else if (e.key === 'ArrowRight') {
        if (hasNext) onNavigate(unlocked[currentIndex + 1].dateKey)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [hasPrev, hasNext, currentIndex, unlocked, onNavigate])

  const handleSquareClick = useCallback(
    (square) => {
      if (solved) return

      const newAttempts = attempts + 1
      setAttempts(newAttempts)

      if (square === puzzle.target) {
        setSolved(true)
        setShowExplanation(true)
        if (savedAttempts === null) setSavedAttempts(newAttempts)
        setSquareStyles(prev => ({
          ...prev,
          [square]: { background: 'rgba(34, 197, 94, 0.6)' },
        }))
        if (isDaily && !savedToProgress) {
          saveTodayResult({ puzzleId: puzzle.id, attempts: newAttempts })
          setSavedToProgress(true)
          setStreak(getStreak())
        } else if (!isDaily && entry) {
          saveResultForDate(entry.dateKey, { puzzleId: puzzle.id, attempts: newAttempts })
        }
      } else {
        setWrongSquare(true)
        setSquareStyles(prev => ({
          ...prev,
          [square]: { background: 'rgba(220, 53, 69, 0.55)' },
        }))
        setTimeout(() => {
          setSquareStyles(prev => ({
            ...prev,
            [square]: { background: 'rgba(220, 53, 69, 0.35)' },
          }))
          setWrongSquare(false)
        }, 600)
      }
    },
    [solved, attempts, puzzle.target, puzzle.id, isDaily, savedToProgress],
  )

  function handleReplay() {
    setSolved(false)
    setShowExplanation(false)
    setAttempts(0)
    setSquareStyles({})
    setWrongSquare(false)
  }

  function handleShowSolution() {
    setSolved(true)
    setShowExplanation(false)
    setSquareStyles({
      [puzzle.target]: { background: 'rgba(34, 197, 94, 0.6)' },
    })
  }

  function handleArchiveNav(dateKey) {
    onNavigate(dateKey)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!puzzle) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <p className="text-[var(--text-secondary)]">Puzzle not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center px-4 py-6">
      <div className="flex flex-col items-center gap-4 w-full max-w-2xl">
        <header className="w-full flex items-center">
          <button
            onClick={onBack}
            className="sm:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-2 -ml-2 rounded-lg"
            aria-label="Back to hub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </button>
          <div className="hidden sm:flex w-16 shrink-0 items-center justify-center">
            <button
              onClick={onBack}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-2 rounded-lg"
              aria-label="Back to hub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </button>
          </div>

          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-[var(--text-primary)]">
              Puzzle #{puzzleNumber}
            </h1>
            {puzzleDate && (
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{puzzleDate}</p>
            )}
            {streak > 1 && (
              <span className="text-xs text-amber-400">
                &#128293; {streak}
              </span>
            )}
          </div>

          <div className="w-[36px] sm:w-16" />
        </header>

        <HintCard
          hint={puzzle.hint}
          category={puzzle.category}
          categoryLabel={categoryLabel}
          categoryColor={categoryColor}
          attempts={attempts}
          wrongSquare={wrongSquare}
        />
        {previouslySolved && !solved && (
          <button
            onClick={handleShowSolution}
            className="px-4 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors -mt-2"
          >
            Show Solution
          </button>
        )}
        {solved && !showExplanation && (
          <button
            onClick={() => setShowExplanation(true)}
            className="px-4 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--correct)] text-[var(--correct)] hover:text-[var(--text-primary)] transition-colors -mt-2"
          >
            View Explanation
          </button>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full justify-center">
          <div className="hidden sm:flex w-16 shrink-0 flex-col items-center justify-center gap-1">
            {hasPrev ? (
              <>
                <button
                  onClick={() => onNavigate(unlocked[currentIndex - 1].dateKey)}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Previous puzzle"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <span className="text-[10px] text-[var(--text-faint)]">
                  {formatShortDate(unlocked[currentIndex - 1].dateKey)}
                </span>
              </>
            ) : (
              <div className="w-12 h-12" />
            )}
          </div>

          <div className="relative w-full max-w-[560px] aspect-square overflow-hidden">
            <PuzzleBoard
              fen={puzzle.fen}
              squareStyles={squareStyles}
              onSquareClick={handleSquareClick}
              boardOrientation={puzzle.orientation || 'white'}
              hideNotation={puzzle.type === 'vision'}
              showPieces={puzzle.type !== 'vision'}
            />
          </div>

          <div className="hidden sm:flex w-16 shrink-0 flex-col items-center justify-center gap-1">
            {hasNext ? (
              <>
                <button
                  onClick={() => onNavigate(unlocked[currentIndex + 1].dateKey)}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Next puzzle"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
                <span className="text-[10px] text-[var(--text-faint)]">
                  {formatShortDate(unlocked[currentIndex + 1].dateKey)}
                </span>
              </>
            ) : (
              <div className="w-12 h-12" />
            )}
          </div>
        </div>

        <div className="flex sm:hidden items-center justify-center gap-8 -mt-1">
          <div className="flex flex-col items-center gap-1">
            {hasPrev ? (
              <>
                <button
                  onClick={() => onNavigate(unlocked[currentIndex - 1].dateKey)}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Previous puzzle"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <span className="text-[10px] text-[var(--text-faint)]">
                  {formatShortDate(unlocked[currentIndex - 1].dateKey)}
                </span>
              </>
            ) : (
              <div className="w-11 h-11" />
            )}
          </div>
          <div className="flex flex-col items-center gap-1">
            {hasNext ? (
              <>
                <button
                  onClick={() => onNavigate(unlocked[currentIndex + 1].dateKey)}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Next puzzle"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
                <span className="text-[10px] text-[var(--text-faint)]">
                  {formatShortDate(unlocked[currentIndex + 1].dateKey)}
                </span>
              </>
            ) : (
              <div className="w-11 h-11" />
            )}
          </div>
        </div>

        {solved && showExplanation && (
          <div className="w-full flex justify-center">
            <div className="hidden sm:block w-16 shrink-0" />
            <div className="w-full max-w-[560px]">
              <ResultCard
                explanation={puzzle.explanation}
                story={puzzle.story}
                onNextPuzzle={onBack}
                onReplay={handleReplay}
                onClose={() => setShowExplanation(false)}
                puzzleNumber={puzzleNumber}
                attempts={savedAttempts ?? attempts}
                streak={streak}
              />
            </div>
            <div className="hidden sm:block w-16 shrink-0" />
          </div>
        )}

        <div className="w-full flex flex-col items-center gap-4">
          <button
            onClick={() => setShowArchive(!showArchive)}
            className="px-5 py-2 rounded-full text-sm font-medium bg-[var(--bg-card-dim)] hover:bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {showArchive ? 'Hide Archive' : 'Browse Archive'}
          </button>
          {showArchive && <PuzzleTimeline onPlayPuzzle={handleArchiveNav} />}
        </div>
      </div>
    </div>
  )
}
