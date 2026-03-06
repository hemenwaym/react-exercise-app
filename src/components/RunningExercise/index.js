import React, { useState, useEffect } from "react";

function RunningExercise({ name }) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let timer;

    if (running) {
      timer = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(timer);
  }, [running]);

  const formatTime = (t) => {
    const minutes = Math.floor(t / 60000);
    const seconds = Math.floor((t % 60000) / 1000);
    const milliseconds = Math.floor((t % 1000) / 10);

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0") +
      ":" +
      String(milliseconds).padStart(2, "0")
    );
  };

  const recordLap = () => {
    setLaps([...laps, formatTime(time)]);
  };

  const reset = () => {
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <div>
      <h2>{name}</h2>

      <h3>{formatTime(time)}</h3>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={recordLap}>Lap</button>
      <button onClick={reset}>Reset</button>

      <h3>Laps</h3>

      <ul>
        {laps.map((lap, index) => (
          <li key={index}>Lap {index + 1}: {lap}</li>
        ))}
      </ul>
    </div>
  );
}

export default RunningExercise;
