import logo from "./logo.svg";
import "./App.css";
import CounterDisplay from "./CounterDisplay";
import { useState } from "react";
import CounterButtons from "./CounterButton";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  return (
    <div>
      <CounterDisplay count={count} />
      <CounterButtons increment={increment} decrement={decrement} />
    </div>
  );
}

export default App;
