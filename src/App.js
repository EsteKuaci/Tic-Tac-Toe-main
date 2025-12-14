import React, { useState, useEffect } from "react";

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default function Board() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));

  useEffect(() => {
    if (!xIsNext && !calculateWinner(squares)) {
      const botMove = getBotMove(squares);
      setTimeout(() => {
        const nextSquares = squares.slice();
        nextSquares[botMove] = "O";
        setSquares(nextSquares);
        setXIsNext(true);
      }, 500);
    }
  }, [squares, xIsNext]);

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    }
    setSquares(nextSquares);
    setXIsNext(false);
  }

  const winner = calculateWinner(squares);
  let status;

  if (winner) {
    status =
      winner === "X"
        ? "Selamat, Kamu menang yeeeeaah!"
        : "Kamu Pecundang! Try again?";
  } else if (squares.every((item) => item !== null)) {
    status = "Game Over. Try again?";
  } else {
    status = "Next player: " + (xIsNext ? "You" : "Bot");
  }

  function restartGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <>
      <div className="headings">
        <h1 className="title">Bermain Tic Tac Toe</h1>
        <div className="typewriter">
          <h2 className="subtitle">Can You beat the bot?</h2>
        </div>
        <div className="status">{status}</div>
      </div>

      <div className="board">
        {[0, 3, 6].map((row) => (
          <div className="board-row" key={row}>
            {[0, 1, 2].map((col) => {
              const index = row + col;
              return (
                <Square
                  key={index}
                  value={squares[index]}
                  onSquareClick={() => handleClick(index)}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="txt-container">
        <p className="explanation">Created with love❤️ and a cup of coffee.</p>
        {/* <p className="explanation-1">
          To see the source code or more projects,
        </p>
        <a href="https://portfolio-website-jeanithas-projects.vercel.app/">
          visit my website here
        </a> */}
      </div>

      <div className="btn-container">
        <button className="reload-btn" onClick={restartGame}>
          Restart Game
        </button>
      </div>
    </>
  );
}

function calculateWinner(squares) {
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a] === "X" ? "X" : "Bot";
    }
  }
  return null;
}

function getBotMove(squares) {
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] === "O" && squares[a] === squares[b] && squares[c] === null)
      return c;
    if (squares[b] === "O" && squares[b] === squares[c] && squares[a] === null)
      return a;
    if (squares[c] === "O" && squares[c] === squares[a] && squares[b] === null)
      return b;
  }

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] === "X" && squares[a] === squares[b] && squares[c] === null)
      return c;
    if (squares[b] === "X" && squares[b] === squares[c] && squares[a] === null)
      return a;
    if (squares[c] === "X" && squares[c] === squares[a] && squares[b] === null)
      return b;
  }

  if (squares[4] === null) return 4;

  const corners = [0, 2, 6, 8];
  const emptyCorners = corners.filter((c) => squares[c] === null);
  if (emptyCorners.length > 0) {
    return emptyCorners[Math.floor(Math.random() * emptyCorners.length)];
  }

  const emptySquares = squares
    .map((v, i) => (v === null ? i : null))
    .filter((v) => v !== null);

  return emptySquares[Math.floor(Math.random() * emptySquares.length)];
}
