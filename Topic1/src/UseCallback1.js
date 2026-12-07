// import React, { useState } from "react";
// import UseCallback2 from "./UseCallback2";

// const UseCallback1 = () => {
//   const [count, setCount] = useState(0);
//   const [search, setSearch] = useState("");

//   const refreshUsers = () => {
//     console.log("Fetching users...");
//   };
//   return (
//     <div>
//       <button onClick={() => setCount(count + 1)}>Increase Count</button>

//       <input
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search..."
//       />

//       <UseCallback2 onRefresh={refreshUsers} />
//     </div>
//   );
// };

// export default UseCallback1;

//----------------------------

import React, { useCallback, useState } from "react";
import UseCallback2 from "./UseCallback2";
import UseCallback3 from "./UseCallback3";

const UseCallback1 = () => {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const refreshUsers = useCallback(() => {
    console.log("Fetching users...");
  }, []);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>
      <br />

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
      />

      <UseCallback2 onRefresh={refreshUsers} />
      <UseCallback3 onRefresh={refreshUsers} />
    </div>
  );
};

export default UseCallback1;

// Every time UseCallback1 re-renders, a new function object is created.

// Example:

// Render 1 -> refreshUsers = Function A
// Render 2 -> refreshUsers = Function B
// Render 3 -> refreshUsers = Function C

// Even though the code is the same, JavaScript treats them as different functions because they have different references.

// So when:

// <UseCallback2 onRefresh={refreshUsers} />

// React sees:

// Old prop !== New prop

// and the child receives a new prop.

// Example 2 (With useCallback)
// const refreshUsers = useCallback(() => {
//   console.log("Fetching users...");
// }, []);

// Now React stores the function and reuses it.

// Render 1 -> Function A
// Render 2 -> Function A
// Render 3 -> Function A

// The function reference remains the same because the dependency array is empty.
