import { useState } from 'react'
import { CATEGORY_LABELS, CATEGORY_COLORS, DAY_CATEGORIES } from '../data/puzzles'
import PuzzleBoard from './PuzzleBoard'

const CATEGORY_DESCRIPTIONS = {
  coord_drill: 'Find a specific square on the board with no coordinate labels. Builds raw board geometry and coordinate fluency.',
  piece_relations: 'Identify undefended pieces, hanging material, or pieces with no escape squares. Sharpens tactical awareness.',
  target_square: 'Locate the weak link in a pawn chain, an outpost, or a key square. Develops positional understanding.',
  prophylaxis: 'Anticipate the opponent\'s most dangerous threat before it happens. Trains defensive vision.',
  square_control: 'Determine which color complex or diagonal is dominated. Builds strategic evaluation skills.',
  move_purpose: 'Given a grandmaster move, identify which specific square it now controls. Deepens understanding of move intent.',
}

const CATEGORY_EXAMPLES = {
  coord_drill: {
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    hint: 'Click the square f7.',
  },
  piece_relations: {
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    hint: 'One of Black\'s pieces stands proud but unprotected. Find the hanging piece.',
  },
  target_square: {
    fen: 'rnbqkbnr/pppppppp/8/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
    hint: 'Two pawns stand side by side — which one is the base of the chain?',
  },
  prophylaxis: {
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1',
    hint: 'If Black could move twice, where would they strike?',
  },
  square_control: {
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    hint: 'Find the pawn that commands the center.',
  },
  move_purpose: {
    fen: 'r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 5',
    hint: 'White just castled kingside. Which square did the king move to?',
  },
}

const DAYS = [
  { key: 1, label: 'Mon' },
  { key: 2, label: 'Tue' },
  { key: 3, label: 'Wed' },
  { key: 4, label: 'Thu' },
  { key: 5, label: 'Fri' },
  { key: 6, label: 'Sat' },
  { key: 0, label: 'Sun' },
]

export default function GuideScreen({ onBack }) {
  const [activeDay, setActiveDay] = useState(1)
  const category = DAY_CATEGORIES[activeDay]
  const catColor = CATEGORY_COLORS[category]
  const example = CATEGORY_EXAMPLES[category]

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center px-4 py-6">
      <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
        <header className="w-full flex items-center">
          <button
            onClick={onBack}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-2 -ml-2 rounded-lg"
            aria-label="Back to hub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-[var(--text-primary)]">How to Play</h1>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Daily puzzle categories</p>
          </div>
          <div className="w-[36px]" />
        </header>

        <div className="w-full flex flex-col sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-1.5 sm:w-24 shrink-0 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
            {DAYS.map((day) => {
              const dayCat = DAY_CATEGORIES[day.key]
              const dayColor = CATEGORY_COLORS[dayCat]
              const isActive = activeDay === day.key

              return (
                <button
                  key={day.key}
                  onClick={() => setActiveDay(day.key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm font-medium transition-colors shrink-0 ${
                    isActive
                      ? 'bg-[var(--bg-card)] border border-[var(--border-accent)] text-[var(--text-primary)]'
                      : 'bg-[var(--bg-card-dim)] border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
                  }`}
                  style={isActive ? { boxShadow: 'var(--card-shadow)' } : undefined}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: dayColor?.text }}
                  />
                  <span>{day.label}</span>
                </button>
              )
            })}
          </div>

          <div className="flex-1 bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] p-5" style={{ boxShadow: 'var(--card-shadow)' }}>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-sm font-bold px-2.5 py-0.5 rounded-full border"
                style={{
                  backgroundColor: catColor?.bg,
                  color: catColor?.text,
                  borderColor: catColor?.border,
                }}
              >
                {CATEGORY_LABELS[category]}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                Every {DAYS.find(d => d.key === activeDay)?.label}
              </span>
            </div>

            <p className="text-[var(--text-primary)] text-sm leading-relaxed mb-4">
              {CATEGORY_DESCRIPTIONS[category]}
            </p>

            <div className="border-t border-[var(--border)] pt-4">
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wide font-semibold mb-2">
                Example puzzle
              </p>
              <p className="text-xs text-[var(--text-secondary)] italic mb-3">
                &ldquo;{example.hint}&rdquo;
              </p>
              <div className="w-full max-w-[240px] mx-auto pointer-events-none">
                <PuzzleBoard
                  fen={example.fen}
                  squareStyles={{}}
                  onSquareClick={() => {}}
                  boardOrientation="white"
                  hideNotation={category === 'coord_drill'}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
