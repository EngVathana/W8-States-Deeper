import React, { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  const handleScoreChange = (i) => {
    const newScore = parseInt(i.target.value) || 0;
    setScore(newScore);
  };

  const getScoreBarStyle = () => {
    const scoreWidth = `${score * 10}%`;

    let scoreColor;
    if (score > 7) {
      scoreColor = "#00ff08";
    } else if (score > 4) {
      scoreColor = "#9cc54b";
    } else if (score > 2) {
      scoreColor = "#f3bc47";
    } else {
      scoreColor = "#f91100"
    }

    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input type="number" min="0" max="10" value={score} onChange={handleScoreChange}></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}
