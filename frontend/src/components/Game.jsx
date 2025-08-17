import React, { useState, useEffect } from "react";

const SIZE = 4;

function getEmptyBoard() {
  return Array(SIZE)
    .fill()
    .map(() => Array(SIZE).fill(0));
}

function getRandomEmptyCell(board) {
  const emptyCells = [];
  board.forEach((row, r) =>
    row.forEach((cell, c) => {
      if (cell === 0) emptyCells.push([r, c]);
    })
  );
  if (emptyCells.length === 0) return null;
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function addRandomTile(board) {
  const newBoard = board.map((row) => [...row]);
  const cell = getRandomEmptyCell(newBoard);
  if (cell) {
    const [r, c] = cell;
    newBoard[r][c] = Math.random() < 0.9 ? 2 : 4;
  }
  return newBoard;
}

function transpose(board) {
  return board[0].map((_, i) => board.map((row) => row[i]));
}

function reverse(board) {
  return board.map((row) => [...row].reverse());
}

function slide(row) {
  const arr = row.filter((n) => n !== 0);
  let score = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === arr[i + 1]) {
      arr[i] *= 2;
      score += arr[i];
      arr[i + 1] = 0;
    }
  }
  const newRow = arr.filter((n) => n !== 0);
  while (newRow.length < SIZE) newRow.push(0);
  return { newRow, score };
}

function moveLeft(board) {
  let score = 0;
  const newBoard = board.map((row) => {
    const { newRow, score: rowScore } = slide(row);
    score += rowScore;
    return newRow;
  });
  return { newBoard, score };
}

function moveRight(board) {
  let score = 0;
  const newBoard = board.map((row) => {
    const { newRow, score: rowScore } = slide([...row].reverse());
    score += rowScore;
    return newRow.reverse();
  });
  return { newBoard, score };
}

function moveUp(board) {
  let score = 0;
  let transposed = transpose(board);
  const moved = moveLeft(transposed);
  score = moved.score;
  const newBoard = transpose(moved.newBoard);
  return { newBoard, score };
}

function moveDown(board) {
  let score = 0;
  let transposed = transpose(board);
  const moved = moveRight(transposed);
  score = moved.score;
  const newBoard = transpose(moved.newBoard);
  return { newBoard, score };
}

function hasMoves(board) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === 0) return true;
      if (c < SIZE - 1 && board[r][c] === board[r][c + 1]) return true;
      if (r < SIZE - 1 && board[r][c] === board[r + 1][c]) return true;
    }
  }
  return false;
}

export default function Game({ onGameOver }) {
  const [board, setBoard] = useState(getEmptyBoard());
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    let newBoard = addRandomTile(getEmptyBoard());
    newBoard = addRandomTile(newBoard);
    setBoard(newBoard);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver) return;
      let moved;
      if (e.key === "ArrowLeft") moved = moveLeft(board);
      else if (e.key === "ArrowRight") moved = moveRight(board);
      else if (e.key === "ArrowUp") moved = moveUp(board);
      else if (e.key === "ArrowDown") moved = moveDown(board);
      else return;

      if (moved) {
        if (JSON.stringify(moved.newBoard) !== JSON.stringify(board)) {
          const withTile = addRandomTile(moved.newBoard);
          setBoard(withTile);
          setScore(score + moved.score);
          if (!hasMoves(withTile)) {
            setGameOver(true);
            if (onGameOver) onGameOver(score + moved.score);
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [board, score, gameOver]);

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-bold mb-2">Score: {score}</h2>
      {gameOver && <p className="text-red-600 font-bold">Game Over!</p>}
      <div className="grid grid-cols-4 gap-2 bg-gray-300 p-4 rounded-lg">
        {board.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              className={`w-16 h-16 flex items-center justify-center font-bold text-lg rounded-md ${
                cell === 0 ? "bg-gray-200" : "bg-yellow-400 text-white"
              }`}
            >
              {cell !== 0 ? cell : ""}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
