// import React, { useRef } from "react";

// const UseRef = () => {
//   const inputRef = useRef(null);
//   const focusInput = () => {
//     inputRef.current.focus();
//   };
//   return (
//     <div>
//       <input type="text" ref={inputRef} placeholder="Enter Text" />
//       <br />
//       <button onClick={focusInput}>Submit</button>
//     </div>
//   );
// };

// export default UseRef;

//----------------------------

import { useRef, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  console.log("hi");

  const handleClick = () => {
    countRef.current += 1;
    console.log("Clicked:", countRef.current);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Click me</button>
      <button onClick={() => setCount(count + 1)}>Update State</button>
    </div>
  );
}

export default App;
