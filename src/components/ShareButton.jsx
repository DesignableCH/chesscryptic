import { useState } from 'react'

export default function ShareButton({ puzzleNumber, attempts, streak, compact }) {
  const [copied, setCopied] = useState(false)

  async function handleShare() {
    const squares = '🟥 '.repeat(Math.max(0, attempts - 1)) + '🟩'
    const text = [
      `Chess Cryptic #${puzzleNumber}`,
      `${squares} (${attempts} ${attempts === 1 ? 'attempt' : 'attempts'})`,
      streak > 1 ? `🔥 Streak: ${streak} days` : null,
      'https://chesscryptic.com',
    ]
      .filter(Boolean)
      .join('\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  if (compact) {
    return (
      <button
        onClick={handleShare}
        className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors shrink-0"
        aria-label={copied ? 'Copied!' : 'Share result'}
        title={copied ? 'Copied!' : 'Share result'}
      >
        {copied ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        )}
      </button>
    )
  }

  return (
    <button
      onClick={handleShare}
      className="flex-1 py-2 px-3 rounded-full border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-semibold transition-colors flex items-center justify-center gap-1.5"
    >
      {copied ? (
        <>
          Copied!
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </>
      ) : (
        <>
          Share
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </>
      )}
    </button>
  )
}
