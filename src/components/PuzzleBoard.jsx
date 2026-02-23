import { Chessboard } from 'react-chessboard'

const EMPTY_FEN = '8/8/8/8/8/8/8/8 w - - 0 1'

export default function PuzzleBoard({
  fen,
  squareStyles,
  onSquareClick,
  boardOrientation = 'white',
  hideNotation = false,
  showPieces = true,
}) {
  const root = document.documentElement
  const style = getComputedStyle(root)
  const lightSquare = style.getPropertyValue('--bg-board-light').trim() || '#EDEDED'
  const darkSquare = style.getPropertyValue('--bg-board-dark').trim() || '#3C3C3C'

  return (
    <div className="w-full aspect-square max-w-[560px] rounded-lg overflow-hidden p-1 bg-[var(--bg-board-dark)]" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15), 0 1px 4px rgba(0, 0, 0, 0.1)' }}>
      <Chessboard
        options={{
          id: 'puzzle-board',
          position: showPieces ? fen : EMPTY_FEN,
          squareStyles,
          allowDragging: false,
          orientation: boardOrientation,
          showNotation: !hideNotation,
          lightSquareStyle: { backgroundColor: lightSquare },
          darkSquareStyle: { backgroundColor: darkSquare },
          onSquareClick: ({ square }) => onSquareClick(square),
          onPieceClick: ({ square }) => onSquareClick(square),
        }}
      />
    </div>
  )
}
