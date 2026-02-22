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

// Ordered to align with day-of-week categories starting from Fri Feb 20, 2026.
// Day 0 (Fri) square_control, Day 1 (Sat) move_purpose, Day 2 (Sun) piece_relations,
// Day 3 (Mon) coord_drill, Day 4 (Tue) piece_relations, Day 5 (Wed) target_square,
// Day 6 (Thu) prophylaxis, then repeat pattern with remaining puzzles.
const PUZZLES = [
  // Day 0 — Fri — Square Control
  {
    id: 10,
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    target: 'e4',
    hint: 'The heart of the battle — find the pawn that commands the center.',
    explanation:
      'White\'s e4 pawn controls d5 and f5, staking a central claim. Combined with Nf3 pressuring e5, White dominates the light central squares. Center control dictates where pieces can and cannot go.',
    difficulty: 'beginner',
    category: 'square_control',
    orientation: 'white',
  },
  // Day 1 — Sat — Move Purpose
  {
    id: 13,
    fen: 'r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 5',
    target: 'g1',
    hint: 'White just castled kingside. Which specific square did the king move to?',
    explanation:
      'Castling tucks the king safely on g1 behind the f2-g2-h2 pawn shield and activates the rook. The purpose of this move is king safety and rook connection — two goals in one.',
    difficulty: 'beginner',
    category: 'move_purpose',
    orientation: 'white',
  },
  // Day 2 — Sun — Piece Relations
  {
    id: 1,
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    target: 'c5',
    hint: 'One of Black\'s pieces stands proud but unprotected. Find the hanging piece.',
    explanation:
      'The Bc5 bishop is undefended — no pawn or piece guards it. Recognizing hanging pieces is the foundation of tactical awareness.',
    difficulty: 'beginner',
    category: 'piece_relations',
    orientation: 'white',
  },
  // Day 3 — Mon — Coordinates
  {
    id: 15,
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    target: 'f7',
    hint: 'Click the square f7.',
    explanation:
      'f7 sits right in front of Black\'s king. Knowing coordinates by instinct — without reading the labels — is the foundation of chess vision.',
    difficulty: 'beginner',
    category: 'coord_drill',
    orientation: 'white',
    coordinateDrill: true,
  },
  // Day 4 — Tue — Piece Relations
  {
    id: 2,
    fen: 'r2qkb1r/ppp2ppp/2n1bn2/3pp3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
    target: 'e6',
    hint: 'A minor piece sits in the open with no allies nearby. Which piece is undefended?',
    explanation:
      'The Be6 bishop has no pawn or piece protecting it. In busy middlegame positions, undefended pieces become tactical liabilities.',
    difficulty: 'intermediate',
    category: 'piece_relations',
    orientation: 'white',
  },
  // Day 5 — Wed — Target Square
  {
    id: 4,
    fen: 'rnbqkbnr/pppppppp/8/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
    target: 'd4',
    hint: 'Two pawns stand side by side — which one is the base of the chain?',
    explanation:
      'The d4 pawn is the base of the pawn chain. Unlike e4, it cannot be supported by another pawn from behind, making it the structural weak link that Black will often target with ...c5.',
    difficulty: 'beginner',
    category: 'target_square',
    orientation: 'black',
  },
  // Day 6 — Thu — Prophylaxis
  {
    id: 7,
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1',
    target: 'f2',
    hint: 'If Black could move twice, where would they strike? Find the square White must keep an eye on.',
    explanation:
      'f2 is White\'s Achilles\' heel before castling — only the king guards it. Black\'s Bc5 and Ng4 ideas both aim here. Recognizing prophylactic priorities is key to solid play.',
    difficulty: 'intermediate',
    category: 'prophylaxis',
    orientation: 'white',
  },
  // Day 7 — Fri — Square Control
  {
    id: 11,
    fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2',
    target: 'd5',
    hint: 'Under siege from both flanks, one defender holds the center alone. Find it.',
    explanation:
      'Black\'s d5 pawn is the central pillar under pressure from c4. Whether to hold, capture, or advance it defines the entire character of the Queen\'s Gambit. Whoever controls d5 controls the game.',
    difficulty: 'intermediate',
    category: 'square_control',
    orientation: 'black',
  },
  // Day 8 — Sat — Move Purpose
  {
    id: 14,
    fen: 'r1bqk2r/ppp2ppp/2nb1n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6',
    target: 'c5',
    hint: 'Black developed a bishop to an aggressive diagonal. Which square did it land on, and why?',
    explanation:
      'Bc5 targets f2 — White\'s weakest square before and even after castling. The purpose of this move is to create latent tactical pressure while developing naturally.',
    difficulty: 'intermediate',
    category: 'move_purpose',
    orientation: 'black',
  },
  // Day 9 — Sun — Piece Relations
  {
    id: 3,
    fen: 'r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 5 6',
    target: 'e7',
    hint: 'A piece is developed but blocked in — it defends nothing and attacks nothing. Find the passive piece.',
    explanation:
      'The Be7 bishop is passive: hemmed in by its own pawns on d6/e5 and lacking any active diagonal. Identifying passive pieces helps you find plans to improve them.',
    difficulty: 'intermediate',
    category: 'piece_relations',
    orientation: 'black',
  },
  // Day 10 — Mon — Coordinates
  {
    id: 16,
    fen: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1',
    target: 'c3',
    hint: 'Click the square c3.',
    explanation:
      'c3 is a natural development square for the queenside knight and a key support point for the d4 pawn. Speed in recognizing coordinates unlocks faster board reading.',
    difficulty: 'beginner',
    category: 'coord_drill',
    orientation: 'black',
    coordinateDrill: true,
  },
  // Day 11 — Tue — Target Square (no more piece_relations available)
  {
    id: 5,
    fen: 'r1bqkb1r/pp3ppp/2nppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 6',
    target: 'd5',
    hint: 'A square in the center has no enemy pawn that can ever contest it. Find the outpost.',
    explanation:
      'd5 is a permanent outpost — Black\'s c- and e-pawns have advanced past it and can never challenge a piece placed there. Outposts are ideal homes for knights.',
    difficulty: 'intermediate',
    category: 'target_square',
    orientation: 'white',
  },
  // Day 12 — Wed — Target Square
  {
    id: 6,
    fen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 6',
    target: 'f7',
    hint: 'One square in the enemy camp is guarded by royalty alone. Find the vulnerability.',
    explanation:
      'f7 is the weakest square in Black\'s starting position — only the king defends it. The Bc4 already eyes it, and many combinations in the Italian Game exploit this fragility.',
    difficulty: 'beginner',
    category: 'target_square',
    orientation: 'white',
  },
  // Day 13 — Thu — Prophylaxis
  {
    id: 8,
    fen: 'rnbq1rk1/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w - - 4 5',
    target: 'd4',
    hint: 'Black\'s bishop and central pawn create latent pressure. Which square is under threat?',
    explanation:
      'Black threatens ...d5, striking at the center and attacking the Bc4. If White doesn\'t address d4 control, Black equalizes with tempo. Anticipating the opponent\'s best idea is prophylactic thinking.',
    difficulty: 'intermediate',
    category: 'prophylaxis',
    orientation: 'black',
  },
  // Day 14 — Fri — Square Control
  {
    id: 12,
    fen: 'rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 4',
    target: 'e4',
    hint: 'White\'s knight and pawns are conspiring to seize a key central square. Which one?',
    explanation:
      'e4 is the target: the Nc3 supports a future e4 push, and c4 pressures d5 to clear the way. Controlling e4 would give White a commanding space advantage in the Slav Defense.',
    difficulty: 'intermediate',
    category: 'square_control',
    orientation: 'white',
  },
  // Day 15 — Sat — Prophylaxis (no more move_purpose available)
  {
    id: 9,
    fen: 'r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 5',
    target: 'g4',
    hint: 'Black eyes an aggressive knight leap. Which square would cause White the most discomfort?',
    explanation:
      '...Ng4 attacks f2 directly and forces White to make concessions. Seeing where the opponent\'s pieces want to go — before they get there — is the essence of prophylaxis.',
    difficulty: 'advanced',
    category: 'prophylaxis',
    orientation: 'black',
  },
]

const START = new Date('2026-02-05')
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
