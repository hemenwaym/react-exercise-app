import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";
import "./App.css";

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Pushups", type: "repetition" },
    { name: "Running", type: "running" },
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
        <div style={{ textAlign: "center" }}>
          <RepetitionExercise name={selectedExercise.name} />

          <button
            onClick={() => setSelectedExercise(null)}
            style={{ marginTop: "20px" }}
          >
            Back to Menu
          </button>
        </div>
      );
    } 
    
    else if (selectedExercise.type === "running") {
      screen = (
        <div style={{ textAlign: "center" }}>
          <RunningExercise name={selectedExercise.name} />

          <button
            onClick={() => setSelectedExercise(null)}
            style={{ marginTop: "20px" }}
          >
            Back to Menu
          </button>
        </div>
      );
    } 
    
    else {
      screen = (
        <div style={{ textAlign: "center" }}>
          <DurationExercise name={selectedExercise.name} />

          <button
            onClick={() => setSelectedExercise(null)}
            style={{ marginTop: "20px" }}
          >
            Back to Menu
          </button>
        </div>
      );
    }
  }

  return <div className="App">{screen}</div>;
}

export default App;