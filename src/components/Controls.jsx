import React from "react";

const Controls = ({ handleCheck, handleReset, handleNewPuzzle }) => {
  return (
    <div className="d-flex justify-content-center gap-2 mt-2 mb-2 px-3">
      <button className="btn btn-success flex-fill" onClick={handleCheck}>
        Check
      </button>
      <button className="btn btn-danger flex-fill" onClick={handleReset}>
        Reset
      </button>
      <button className="btn btn-primary flex-fill" onClick={handleNewPuzzle}>
        New Puzzle
      </button>
    </div>
  );
};

export default Controls;
