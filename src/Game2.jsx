import React, { useEffect, useState } from 'react'

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

const Game2 = () => {
  const [board, setBoard] = useState(Array(9).fill(''))
  const [xTurn, setXTurn] = useState(false) // false -> O's turn, true -> X's turn
  const [winner, setWinner] = useState(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    checkWinner()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board])

  const handleClick = (index) => {
    if (board[index] !== '' || winner) return
    const mark = xTurn ? 'X' : 'O'
    const next = [...board]
    next[index] = mark
    setBoard(next)
    setXTurn(!xTurn)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(''))
    setXTurn(false)
    setWinner(null)
    setMsg('')
  }

  const checkWinner = () => {
    for (const pattern of winPatterns) {
      const [a, b, c] = pattern
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        setWinner(board[a])
        setMsg(`Congratulations, Winner is ${board[a]}`)
        return
      }
    }
    if (board.every((cell) => cell !== '')) {
      setMsg('Game was a Draw!')
    }
  }

  return (
    <div className="game2-container">
      <h1>Welcome To The Game</h1>
      <h1>Tic Tac Toe</h1>
      <div className="board">
        {board.map((value, idx) => (
          <button
            key={idx}
            className="box"
            onClick={() => handleClick(idx)}
            disabled={!!value || !!winner}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="controls">
        <button id="new-btn" onClick={resetGame}>
          New Game
        </button>
        <button id="reset-btn" onClick={resetGame}>
          Reset
        </button>
      </div>

      <div className={`msg-container ${msg ? '' : 'hide'}`}>
        <div id="msg">{msg}</div>
      </div>
    </div>
  )
}

export default Game2
