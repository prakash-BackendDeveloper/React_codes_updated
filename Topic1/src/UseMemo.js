// import React, { useState } from "react";

// const UseMemo = () => {
//   const [count, setCount] = useState(0);
//   const [text, setText] = useState("");

//   const slowCalculation = (num) => {
//     console.log("Calculating...");
//     for (let i = 0; i < 1000000000; i++) {
//       num += 1;
//     }
//     return num;
//   };
//   const result = slowCalculation(count);
//   return (
//     <div>
//       <h2>Result : {result}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <br />
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//     </div>
//   );
// };

// export default UseMemo;

//----------------------------

import React, { useState, useMemo } from "react";

const UseMemo = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const slowCalculation = (num) => {
    console.log("Calculating...");
    for (let i = 0; i < 1000000000; i++) {
      num += 1;
    }
    return num;
  };
  const result = useMemo(() => {
    return slowCalculation(count);
  }, [count]);
  return (
    <div>
      <h2>Result : {result}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
};

export default UseMemo;

// useEffect

// Used for side effects.

// Examples:

// API calls
// Setting up timers
// Updating the DOM
// Local storage operations
// Event listeners
// useEffect(() => {
//   console.log("Fetching data...");
// }, [userId]);

// When userId changes:

// Component re-renders.
// React updates the UI.
// useEffect runs after rendering.
// useMemo

// Used for caching a calculated value.

// Examples:

// Expensive calculations
// Filtering large arrays
// Sorting data
// const filteredUsers = useMemo(() => {
//   console.log("Filtering users...");
//   return users.filter(user => user.age > 18);
// }, [users]);

// When users changes:

// Component re-renders.
// useMemo recalculates the value.
// Returns the cached result.

// If users doesn't change, React reuses the previous value.
