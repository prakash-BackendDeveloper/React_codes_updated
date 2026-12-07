import React, { useState, useEffect } from "react";

function TrafficLight() {
  const [currentLight, setCurrentLight] = useState("red");
  const [timers, setTimers] = useState({
    red: 10,
    yellow: 5,
    green: 15,
  });
  const [intervalId, setIntervalId] = useState(null);

  // Function to start automatic cycling
  const startCycle = () => {
    let nextLight = currentLight;
    const cycle = () => {
      if (nextLight === "red") nextLight = "green";
      else if (nextLight === "green") nextLight = "yellow";
      else if (nextLight === "yellow") nextLight = "red";

      setCurrentLight(nextLight);
    };

    const id = setInterval(() => {
      cycle();
    }, timers[nextLight] * 1000);

    setIntervalId(id);
  };

  // useEffect to start cycling on mount and whenever currentLight or timers change
  useEffect(() => {
    if (intervalId) clearInterval(intervalId);

    const id = setTimeout(() => {
      let nextLight;
      if (currentLight === "red") nextLight = "yellow";
      else if (currentLight === "green") nextLight = "red";
      else if (currentLight === "yellow") nextLight = "green";

      setCurrentLight(nextLight);
    }, timers[currentLight] * 1000);

    setIntervalId(id);

    return () => clearTimeout(id);
  }, [currentLight, timers]);

  // Manual activation handler
  const handleManual = (light) => {
    if (intervalId) clearTimeout(intervalId);
    setCurrentLight(light);
  };

  // Adjust timer handler
  const handleAdjustTimer = (light) => {
    const extra = parseInt(prompt(`Add seconds to ${light} timer:`));
    if (!isNaN(extra)) {
      setTimers((prev) => ({
        ...prev,
        [light]: prev[light] + extra,
      }));
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Traffic Light System</h1>

      <div style={{ display: "inline-block", background: "#333", padding: 20 }}>
        <div
          style={{
            width: 50,
            height: 50,
            margin: 10,
            borderRadius: "50%",
            backgroundColor: currentLight === "red" ? "red" : "grey",
          }}
        ></div>
        <div
          style={{
            width: 50,
            height: 50,
            margin: 10,
            borderRadius: "50%",
            backgroundColor: currentLight === "yellow" ? "yellow" : "grey",
          }}
        ></div>
        <div
          style={{
            width: 50,
            height: 50,
            margin: 10,
            borderRadius: "50%",
            backgroundColor: currentLight === "green" ? "green" : "grey",
          }}
        ></div>
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => handleManual("red")}>Red</button>
        <button onClick={() => handleManual("yellow")}>Yellow</button>
        <button onClick={() => handleManual("green")}>Green</button>
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => handleAdjustTimer("red")}>
          Increase Red Timer (+ sec)
        </button>
        <button onClick={() => handleAdjustTimer("yellow")}>
          Increase Yellow Timer (+ sec)
        </button>
        <button onClick={() => handleAdjustTimer("green")}>
          Increase Green Timer (+ sec)
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        <p>
          Current Timers - Red: {timers.red}s | Yellow: {timers.yellow}s |
          Green: {timers.green}s
        </p>
      </div>
    </div>
  );
}

export default TrafficLight;
