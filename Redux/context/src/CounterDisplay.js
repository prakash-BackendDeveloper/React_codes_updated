import { useContext } from "react";
import { CounterContext, useCounter } from "./Context/CounterContext";

const CounterDisplay = () => {
  const { count } = useContext(CounterContext);
  // const { count } = useCounter();
  return <h1>{count}</h1>;
};

export default CounterDisplay;
