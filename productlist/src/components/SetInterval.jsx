import React, { useEffect, useState } from "react";

const TimerComponent = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    //The interval continues running even after the component is removed from the page, causing a memory leak.
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
      
    // 🔴 Cleanup function:This stops the interval and prevents memory leaks.
    return () => {
      clearInterval(timer);
      console.log("Timer cleared");
    };
  }, []);

  return <h1>Timer: {count}</h1>;
};

export default TimerComponent;
