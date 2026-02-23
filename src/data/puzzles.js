export const CATEGORY_LABELS = {
  piece_relations: 'Piece Relations',
  target_square: 'Target Square',
  prophylaxis: 'Prophylaxis',
  square_control: 'Square Control',
  move_purpose: 'Move Purpose',
  coord_drill: 'Coordinates',
}

export const CATEGORY_COLORS = {
  piece_relations: { bg: 'rgba(59,130,246,0.1)', text: '#3B82F6', border: 'rgba(59,130,246,0.25)' },
  target_square: { bg: 'rgba(217,170,46,0.1)', text: '#D4A017', border: 'rgba(217,170,46,0.25)' },
  prophylaxis: { bg: 'rgba(225,90,90,0.1)', text: '#DC6B6B', border: 'rgba(225,90,90,0.25)' },
  square_control: { bg: 'rgba(72,170,96,0.1)', text: '#48AA60', border: 'rgba(72,170,96,0.25)' },
  move_purpose: { bg: 'rgba(147,100,230,0.1)', text: '#9364E6', border: 'rgba(147,100,230,0.25)' },
  coord_drill: { bg: 'rgba(56,178,172,0.1)', text: '#38B2AC', border: 'rgba(56,178,172,0.25)' },
}

export const DAY_CATEGORIES = {
  0: 'piece_relations', // Sunday
  1: 'coord_drill',     // Monday
  2: 'piece_relations', // Tuesday
  3: 'target_square',   // Wednesday
  4: 'prophylaxis',     // Thursday
  5: 'square_control',  // Friday
  6: 'move_purpose',    // Saturday
}

// 7-day skill cycle: Mon-Sun, starting from Mon Feb 16 2026 (for testing).
// Cycles with modulo so the pattern repeats every week.
const PUZZLES = [
  // Day 0 — Mon — Coordinates (vision: empty board)
  {
    id: 15,
    fen: '8/8/8/8/8/8/8/8 w - - 0 1',
    target: 'f7',
    hint: 'Click the square f7.',
    explanation:
      'f7 sits right in front of Black\'s king. Knowing coordinates by instinct — without reading the labels — is the foundation of chess vision.',
    story: null,
    type: 'vision',
    difficulty: 'beginner',
    category: 'coord_drill',
    orientation: 'white',
  },
  // Day 1 — Tue — Piece Relations
  {
    id: 1,
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    target: 'c5',
    hint: 'One of Black\'s pieces stands proud but unprotected. Find the hanging piece.',
    explanation:
      'The Bc5 bishop is undefended — no pawn or piece guards it. Recognizing hanging pieces is the foundation of tactical awareness.',
    story: null,
    type: 'standard',
    difficulty: 'beginner',
    category: 'piece_relations',
    orientation: 'white',
  },
  // Day 2 — Wed — Target Square
  {
    id: 4,
    fen: 'rnbqkbnr/pppppppp/8/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
    target: 'd4',
    hint: 'Two pawns stand side by side — which one is the base of the chain?',
    explanation:
      'The d4 pawn is the base of the pawn chain. Unlike e4, it cannot be supported by another pawn from behind, making it the structural weak link that Black will often target with ...c5.',
    story: null,
    type: 'standard',
    difficulty: 'beginner',
    category: 'target_square',
    orientation: 'black',
  },
  // Day 3 — Thu — Prophylaxis
  {
    id: 7,
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1',
    target: 'f2',
    hint: 'If Black could move twice, where would they strike? Find the square White must keep an eye on.',
    explanation:
      'f2 is White\'s Achilles\' heel before castling — only the king guards it. Black\'s Bc5 and Ng4 ideas both aim here. Recognizing prophylactic priorities is key to solid play.',
    story: null,
    type: 'standard',
    difficulty: 'intermediate',
    category: 'prophylaxis',
    orientation: 'white',
  },
  // Day 4 — Fri — Square Control
  {
    id: 10,
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    target: 'e4',
    hint: 'The heart of the battle — find the pawn that commands the center.',
    explanation:
      'White\'s e4 pawn controls d5 and f5, staking a central claim. Combined with Nf3 pressuring e5, White dominates the light central squares. Center control dictates where pieces can and cannot go.',
    story: null,
    type: 'standard',
    difficulty: 'beginner',
    category: 'square_control',
    orientation: 'white',
  },
  // Day 5 — Sat — Move Purpose
  {
    id: 13,
    fen: 'r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 5',
    target: 'g1',
    hint: 'White just castled kingside. Which specific square did the king move to?',
    explanation:
      'Castling tucks the king safely on g1 behind the f2-g2-h2 pawn shield and activates the rook. The purpose of this move is king safety and rook connection — two goals in one.',
    story: null,
    type: 'standard',
    difficulty: 'beginner',
    category: 'move_purpose',
    orientation: 'white',
  },
  // Day 6 — Sun — Piece Relations
  {
    id: 2,
    fen: 'r2qkb1r/ppp2ppp/2n1bn2/3pp3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
    target: 'e6',
    hint: 'A minor piece sits in the open with no allies nearby. Which piece is undefended?',
    explanation:
      'The Be6 bishop has no pawn or piece protecting it. In busy middlegame positions, undefended pieces become tactical liabilities.',
    story: null,
    type: 'standard',
    difficulty: 'intermediate',
    category: 'piece_relations',
    orientation: 'white',
  },
]

const START = new Date('2026-02-16')
const MS_PER_DAY = 1000 * 60 * 60 * 24

function diffDays(date) {
  return Math.floor((date - START) / MS_PER_DAY)
}

export function getDailyPuzzle(date = new Date()) {
  const days = diffDays(date)
  const index = ((days % PUZZLES.length) + PUZZLES.length) % PUZZLES.length
  return { puzzle: PUZZLES[index], puzzleNumber: Math.max(days + 1, 1) }
}

export function getPuzzleById(id) {
  return PUZZLES.find((p) => p.id === id)
}

export function getAllUnlockedPuzzles() {
  const today = new Date()
  const days = diffDays(today)
  const count = days + 1
  const results = []

  for (let i = 0; i < count; i++) {
    const date = new Date(START)
    date.setDate(date.getDate() + i)
    const index = i % PUZZLES.length
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    results.push({
      puzzle: PUZZLES[index],
      puzzleNumber: i + 1,
      dateKey: date.toISOString().slice(0, 10),
      label: diffDays(today) === i ? 'Today' : dayNames[date.getDay()],
      dayOfWeek: date.getDay(),
      isToday: diffDays(today) === i,
    })
  }

  return results
}

export function getPastPuzzles(count = 5) {
  const all = getAllUnlockedPuzzles()
  return all.slice(-count)
}

export { PUZZLES }
