import React from "react";
import classNames from "classnames";

const Grid = ({
  board,
  puzzle,
  handleInputChange,
  selected,
  setSelected,
  highlightValue,
  setHighlightValue,
  greenCount,
}) => {
  return (
    <div className="myContainer">
      <table className="mytable">
        <tbody>
          {board.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => {
                const isPrefilled = puzzle[rIdx][cIdx] !== null;
                const cellIndex = rIdx * 9 + cIdx;
                return (
                  <td
                    key={cIdx}
                    className={classNames("cell", {
                      "same-row": selected && rIdx === selected[0],
                      "same-col": selected && cIdx === selected[1],
                      "same-box":
                        selected &&
                        Math.floor(rIdx / 3) === Math.floor(selected[0] / 3) &&
                        Math.floor(cIdx / 3) === Math.floor(selected[1] / 3),
                      green: cellIndex < greenCount,
                      prefilled: isPrefilled,
                    })}
                  >
                    <input
                      className={classNames("myInput", {
                        highlight: cell && cell === highlightValue, // highlight matching numbers
                        selected:
                          selected &&
                          selected[0] === rIdx &&
                          selected[1] === cIdx, // highlight current cell
                      })}
                      type="text"
                      maxLength={1}
                      value={cell ?? ""}
                      readOnly={isPrefilled}
                      onClick={() => setSelected([rIdx, cIdx])}
                      onChange={(e) =>
                        handleInputChange(rIdx, cIdx, e.target.value)
                      }
                      onFocus={() => {
                        setSelected([rIdx, cIdx]);
                        setHighlightValue(cell);
                      }}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Grid;
