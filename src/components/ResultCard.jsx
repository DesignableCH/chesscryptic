import ShareButton from './ShareButton'

export default function ResultCard({
  explanation,
  onNextPuzzle,
  onReplay,
  onClose,
  puzzleNumber,
  attempts,
  streak,
}) {
  return (
    <div className="relative w-full max-w-md bg-[var(--bg-card)] border border-[var(--correct)] rounded-2xl px-5 py-4 animate-slide-up" style={{ boxShadow: 'var(--card-shadow)' }}>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-dim)] transition-colors"
          aria-label="Close explanation"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}

      <div className="flex items-center gap-2 mb-2">
        <span className="text-[var(--correct)] text-lg">&#10003;</span>
        <h2 className="text-lg font-bold text-[var(--correct)]">Well Done!</h2>
      </div>

      <p className="text-[var(--text-primary)] text-sm leading-relaxed mb-3 pr-6">
        {explanation}
      </p>

      <div className="flex items-center gap-2">
        {onReplay && (
          <button
            onClick={onReplay}
            className="flex-1 py-2 px-3 rounded-full border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-semibold transition-colors"
          >
            Replay
          </button>
        )}
        <button
          onClick={onNextPuzzle}
          className="flex-1 py-2 px-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-bold transition-colors"
        >
          Back to Hub
        </button>
        {puzzleNumber != null && (
          <ShareButton
            puzzleNumber={puzzleNumber}
            attempts={attempts}
            streak={streak}
            compact
          />
        )}
      </div>
    </div>
  )
}
