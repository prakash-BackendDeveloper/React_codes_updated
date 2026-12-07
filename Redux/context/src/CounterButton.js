import { useContext } from "react";
import { CounterContext, useCounter } from "./Context/CounterContext";

const CounterButton = () => {
  const { increment, decrement } = useContext(CounterContext);
  // const { increment, decrement } = useCounter();
  return (
    <div className="buttons">
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default CounterButton;
