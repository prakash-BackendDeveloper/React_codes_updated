import React, { use, useEffect, useState } from "react";

const Counter = ({ initialCount }) => {
  const [count, setCount] = useState(initialCount);
  const increment = () => {
    // console.log("Before ", count);
    setCount(count + 1);
  };
  const decrement = () => {
    // console.log("Before ", count);
    setCount(count - 1);
    // console.log("After ", count);
  };

  return (
    <div>
      <button onClick={increment}>+</button>
      <p>{count}</p>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default Counter;
