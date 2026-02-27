import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import "./App.css";

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Pushups", type: "repetition" },
    { name: "Running", type: "duration" },
    { name: "Plank", type: "duration" }
  ];

let screen = (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <h1>Exercise Menu</h1>

    {exercises.map((exercise, index) => (
      <button
        key={index}
        onClick={() => setSelectedExercise(exercise)}
        style={{
          margin: "10px",
          padding: "10px 20px",
          width: "200px"
        }}
      >
        {exercise.name}
      </button>
    ))}
  </div>
);

  if (selectedExercise) {
    if (selectedExercise.type === "repetition") {
      screen = (
        <div>
          <RepetitionExercise name={selectedExercise.name} />
          <button onClick={() => setSelectedExercise(null)}>
            Back to Menu
          </button>
        </div>
      );
    } else {
      screen = (
        <div>
          <DurationExercise name={selectedExercise.name} />
          <button onClick={() => setSelectedExercise(null)}>
            Back to Menu
          </button>
        </div>
      );
    }
  }

  return <div className="App">{screen}</div>;
}

export default App;