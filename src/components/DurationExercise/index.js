import React, { useState, useEffect } from "react";

function DurationExercise({ name }) {
  const [milliseconds, setMilliseconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setMilliseconds(prev => prev + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = () => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const ms = milliseconds % 1000;

    const paddedMins = mins < 10 ? "0" + mins : mins;
    const paddedSecs = secs < 10 ? "0" + secs : secs;
    const paddedMs =
      ms < 10
        ? "00" + ms
        : ms < 100
        ? "0" + ms
        : ms;

    return `${paddedMins}:${paddedSecs}:${paddedMs}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setMilliseconds(0);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2>{name}</h2>

      <h3>{formatTime()}</h3>

      <button
        onClick={() => setIsRunning(true)}
        style={{ margin: "5px", padding: "10px 20px", width: "200px" }}
      >
        Start
      </button>

      <button
        onClick={resetTimer}
        style={{ margin: "5px", padding: "10px 20px", width: "200px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default DurationExercise;