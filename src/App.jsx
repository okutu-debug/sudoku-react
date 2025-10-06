import { useEffect, useState } from "react";
import "./App.css";
import React from "react";
import Grid from "./components/Grid";
import Controls from "./components/Controls";
import { fetchPuzzle } from "./fetch-puzzle";

function App() {
  const emptyBoard = Array(9)
    .fill(null)
    .map(() => Array(9).fill(null));
  const emptyPuzzle = Array(9)
    .fill(null)
    .map(() => Array(9).fill(null));

  const mySolution = Array(9)
    .fill(null)
    .map(() => Array(9).fill(null));

  const [board, setBoard] = useState(null);
  const [puzzle, setPuzzle] = useState(null);
  const [solution, setSolution] = useState(null);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [highlightValue, setHighlightValue] = useState(null);
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState(null);
  const [greenCount, setGreenCount] = useState(0);

  //get a new puzzle on initial load
  useEffect(() => {
    fetchPuzzle({
      setError,
      setStatus,
      setPuzzle,
      setSolution,
      setBoard,
      setSelected,
      setHighlightValue,
    });
  }, []);

  const handleInputChange = (rIdx, cIdx, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      setBoard((prevBoard) => {
        const newBoard = prevBoard.map((row) => [...row]); // clone
        newBoard[rIdx][cIdx] = value === "" ? null : parseInt(value, 10);
        return newBoard;
      });
    }
  };

  const handleCheck = () => {
    const flatBoard = board.flat();
    const flatSolution = solution.flat();
    const isCorrect = flatBoard.every((cell, i) => cell === flatSolution[i]);
    if (isCorrect) {
      setStatus(true);
      setMessage("Congratulations! You've solved the puzzle!");

      let count = 0;
      const totalCells = 81;
      const interval = setInterval(() => {
        count++;
        setGreenCount(count);
        if (count === totalCells) clearInterval(interval);
      }, 30);
    } else {
      setStatus(false);
      setMessage("Incorrect solution. Keep trying!");
    }
  };
  const handleReset = () => {
    setBoard(puzzle.map((row) => [...row]));
    setStatus(null);
    setMessage(null);
    setSelected(null);
    setGreenCount(0);
  };
  const handleNewPuzzle = () => {
    setGreenCount(0);
    fetchPuzzle({
      setError,
      setStatus,
      setPuzzle,
      setSolution,
      setBoard,
      setSelected,
    });
  };

  return (
    <div className="text-center">
      {/* <h1>Sudoku</h1> */}
      <br />
      <br />
      {status !== null && (
        <div
          className={status ? " alert alert-success" : " alert alert-danger"}
          role="alert"
        >
          {message}
        </div>
      )}
      {!board || !puzzle || !solution ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="card">
          <Grid
            board={board}
            puzzle={puzzle}
            selected={selected}
            setSelected={setSelected}
            highlightValue={highlightValue}
            setHighlightValue={setHighlightValue}
            handleInputChange={handleInputChange}
            greenCount={greenCount}
          />
          <Controls
            handleCheck={handleCheck}
            handleReset={handleReset}
            handleNewPuzzle={handleNewPuzzle}
          />
        </div>
      )}
    </div>
  );
}
export default App;
