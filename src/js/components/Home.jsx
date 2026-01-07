import React, { useState, useEffect } from "react";
import TrafficLight from "./TrafficLight.jsx";

function Home() {
  // glowing color rn (null = all off)
  const [activeColor, setActiveColor] = useState("red");

  // avaz shodan light be surate auto
  const [autoMode, setAutoMode] = useState(false);

  // shamel budane banafsh
  const [includePurple, setIncludePurple] = useState(false); //true vaghti mire ru halate auto

  // List rang haei ke shamele semaforo hastan
  const colors = includePurple
    ? ["red", "yellow", "green", "purple"] //if
    : ["red", "yellow", "green"]; //else
	//? ... : ... → ternary; if ... else ...

  // Auto-cycle effect
  useEffect(() => {
    if (!autoMode) return; // age auto mode off, exit imm

    const intervalId = setInterval(() => { //creat an interval, run every 1000ms or 1sec
      setActiveColor(prev => { //update base on previous valor
        const currentIndex = colors.indexOf(prev); //Finds the index of the current color in the array
        const nextIndex =
          currentIndex === -1  // If current color is not found…
            ? 0	//start from the first index/color
            : (currentIndex + 1) % colors.length; //Otherwise move to the next index, wrapping around using modulo.

        return colors[nextIndex];
      });
    }, 1000); // change every second

    // clean up when auto Mode or colors change
    return () => clearInterval(intervalId);
  }, [autoMode, includePurple]); // re-run when these change

  // When  click a specific light
  const handleLightClick = color => {
    setAutoMode(false); // stop auto when user takes control
    setActiveColor(prev => (prev === color ? null : color)); //if clicked color is already active, turn all off (null
  };

  // Toggle auto mode on/off
  const toggleAutoMode = () => {
    setAutoMode(prev => !prev);  // Switches autoMode between true and false.
  };

  // Toggle purple existence
  const togglePurple = () => {
    setIncludePurple(prev => {
      const next = !prev;
      // If we are removing purple and it was active, fall back to red
      if (!next && activeColor === "purple") {
        setActiveColor("red");
      }
      return next;
    });
  };

  return (
    <div className="app-wrapper">
      <h1 className="title">Interactive Traffic Light</h1>
      <p className="subtitle">
        Click a light to turn it on. Use the buttons to play with extra
        functions
      </p>

      <TrafficLight
        activeColor={activeColor} //range alan ro active kon as a prop ersal kon
        colors={colors} //list az rang haei k estefade mikonim bede
        onLightClick={handleLightClick} //vaghti rangi ro click kardim
      />

      <div className="controls container mt-4 text-center">
        <div className="row justify-content-center mb-3">
          <div className="col-auto">
            <button
              className={
                "btn me-2 " +
                (autoMode ? "btn-danger" : "btn-success")
              }
              onClick={toggleAutoMode}
            >
              {autoMode ? "Stop auto cycle" : "Start auto cycle"}
            </button>
          </div>
          <div className="col-auto">
            <button
              className="btn btn-warning"
              onClick={togglePurple}
            >
              {includePurple
                ? "Remove purple light"
                : "Add purple light"}
            </button>
          </div>
        </div>

        <p className="text-light small">
          Current mode:{" "}
          <span className="badge bg-secondary">
            {autoMode ? "Auto cycling" : "Manual"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Home;