import React, { useState, useEffect } from 'react'

interface GameState {
  board: (string | null)[]
  currentPlayer: 'X' | 'O'
  winner: string | null
  gameOver: boolean
  scores: { X: number; O: number; draws: number }
}

const XOGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    gameOver: false,
    scores: { X: 0, O: 0, draws: 0 }
  })

  const [winningLine, setWinningLine] = useState<number[]>([])
  const [showConfetti, setShowConfetti] = useState(false)

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ]

  const checkWinner = (board: (string | null)[]): { winner: string | null; line: number[] } => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line: combination }
      }
    }
    return { winner: null, line: [] }
  }

  const handleCellClick = (index: number) => {
    if (gameState.board[index] || gameState.gameOver) return

    const newBoard = [...gameState.board]
    newBoard[index] = gameState.currentPlayer

    const { winner, line } = checkWinner(newBoard)
    const isDraw = !winner && newBoard.every(cell => cell !== null)

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      winner: winner || (isDraw ? 'Draw' : null),
      gameOver: !!winner || isDraw,
      scores: winner ? {
        ...prev.scores,
        [winner]: prev.scores[winner] + 1
      } : isDraw ? {
        ...prev.scores,
        draws: prev.scores.draws + 1
      } : prev.scores
    }))

    if (winner) {
      setWinningLine(line)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      board: Array(9).fill(null),
      currentPlayer: 'X',
      winner: null,
      gameOver: false
    }))
    setWinningLine([])
    setShowConfetti(false)
  }

  const resetScores = () => {
    setGameState(prev => ({
      ...prev,
      scores: { X: 0, O: 0, draws: 0 }
    }))
  }

  const getCellStyle = (index: number) => {
    const baseStyle = "w-20 h-20 flex items-center justify-center text-4xl font-bold rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2"
    
    if (winningLine.includes(index)) {
      return `${baseStyle} bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-lg animate-pulse border-yellow-300`
    }
    
    if (gameState.board[index]) {
      return `${baseStyle} bg-gradient-to-br from-blue-100 to-purple-100 text-gray-800 shadow-md border-gray-300`
    }
    
    return `${baseStyle} bg-gradient-to-br from-gray-50 to-gray-100 text-gray-400 hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 hover:text-gray-600 border-gray-200`
  }

  const getPlayerIcon = (player: string) => {
    return player === 'X' ? '❌' : '⭕'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <span className="text-2xl">
                {['🎉', '🎊', '✨', '🌟', '💫'][Math.floor(Math.random() * 5)]}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            XO Game
          </h1>
          <p className="text-white/80 text-lg">Classic Tic-Tac-Toe with Style</p>
        </div>

        {/* Score Board */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl p-4 text-center text-white">
            <div className="text-2xl font-bold">{getPlayerIcon('X')}</div>
            <div className="text-sm opacity-90">Player X</div>
            <div className="text-xl font-bold">{gameState.scores.X}</div>
          </div>
          <div className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl p-4 text-center text-white">
            <div className="text-2xl font-bold">🤝</div>
            <div className="text-sm opacity-90">Draws</div>
            <div className="text-xl font-bold">{gameState.scores.draws}</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-4 text-center text-white">
            <div className="text-2xl font-bold">{getPlayerIcon('O')}</div>
            <div className="text-sm opacity-90">Player O</div>
            <div className="text-xl font-bold">{gameState.scores.O}</div>
          </div>
        </div>

        {/* Current Player */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-3 bg-white/20 rounded-full px-6 py-3">
            <span className="text-white/80">Current Turn:</span>
            <span className="text-3xl">{getPlayerIcon(gameState.currentPlayer)}</span>
            <span className="text-white font-semibold text-lg">{gameState.currentPlayer}</span>
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-3 mb-6 p-4 bg-white/10 rounded-2xl">
          {gameState.board.map((cell, index) => (
            <div
              key={index}
              className={getCellStyle(index)}
              onClick={() => handleCellClick(index)}
            >
              {cell && (
                <span className="animate-bounce">
                  {getPlayerIcon(cell)}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Game Status */}
        {gameState.gameOver && (
          <div className="text-center mb-6">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-xl p-4 text-white">
              <div className="text-2xl font-bold mb-2">
                {gameState.winner === 'Draw' ? '🤝 It\'s a Draw!' : `🎉 ${gameState.winner} Wins!`}
              </div>
              <div className="text-sm opacity-90">
                {gameState.winner === 'Draw' ? 'Great game!' : 'Congratulations!'}
              </div>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={resetGame}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
          >
            🔄 New Game
          </button>
          <button
            onClick={resetScores}
            className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
          >
            📊 Reset Scores
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-6 text-center text-white/60 text-sm">
          <p>Click on any empty cell to make your move</p>
          <p>Get three in a row to win!</p>
        </div>
      </div>
    </div>
  )
}

export default XOGame
