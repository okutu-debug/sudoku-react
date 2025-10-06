const SUDOKU_API_ENDPOINT =
  "https://sudoku-api.vercel.app/api/dosuku?query={newboard(limit:1){grids{value,solution}}}";

export const fetchPuzzle = async ({
  setError,
  setStatus,
  setPuzzle,
  setSolution,
  setBoard,
  setSelected,
}) => {
  setError(null);
  setStatus(null);

  try {
    const response = await fetch(SUDOKU_API_ENDPOINT);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("Fetched puzzle data:", data);
    var grid = data.newboard.grids[0];
    var puzzle = grid.value.map((row) =>
      row.map((cell) => (cell === 0 ? null : cell))
    );
    var solution = grid.solution.map((row) =>
      row.map((cell) => (cell === 0 ? null : cell))
    );
    setPuzzle(puzzle);
    setSolution(solution);
    setBoard(puzzle.map((row) => [...row]));
    setSelected(null);
  } catch (error) {
    setError("Failed to fetch puzzle. Please try again.");
    console.error("Error fetching puzzle:", error);
  } finally {
    setStatus(null);
  }
};
