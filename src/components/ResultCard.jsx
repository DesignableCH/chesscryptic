import { useState } from 'react'
import ShareButton from './ShareButton'
import { saveEmail, hasEmail } from '../data/emails'

export default function ResultCard({
  explanation,
  story,
  onNextPuzzle,
  onReplay,
  onClose,
  puzzleNumber,
  attempts,
  streak,
}) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleEmailSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    saveEmail(email)
    setSubmitted(true)
  }

  return (
    <div className="relative w-full max-w-[560px] bg-[var(--bg-card)] border border-[var(--correct)] rounded-2xl px-5 py-4 animate-slide-up" style={{ boxShadow: 'var(--card-shadow)' }}>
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

      {story && (
        <div className="border-t border-[var(--border)] mt-2 pt-2 mb-3">
          <p className="text-[var(--text-secondary)] text-xs leading-relaxed italic">
            {story}
          </p>
        </div>
      )}

      <div className="flex items-center gap-2">
        {onReplay && (
          <button
            onClick={onReplay}
            className="flex-1 py-2 px-3 rounded-full border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-semibold transition-colors"
          >
            Replay
          </button>
        )}
        {puzzleNumber != null && (
          <ShareButton
            puzzleNumber={puzzleNumber}
            attempts={attempts}
            streak={streak}
          />
        )}
      </div>

      <div className="border-t border-[var(--border)] mt-3 pt-3">
        {!submitted ? (
          <form onSubmit={handleEmailSubmit}>
            <p className="text-xs text-[var(--text-muted)] mb-2">
              Get the daily challenge in your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 px-3 py-1.5 rounded-full text-sm bg-[var(--bg-card-dim)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors shrink-0"
              >
                Join
              </button>
            </div>
          </form>
        ) : (
          <p className="text-xs text-[var(--correct)] font-semibold text-center py-1">
            Success! You&apos;re on the list.
          </p>
        )}
      </div>
    </div>
  )
}
