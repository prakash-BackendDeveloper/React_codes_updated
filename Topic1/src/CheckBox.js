import React, { useState } from "react";

const CheckBox = () => {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");

  const showAlert = () => {
    alert(`First Value: ${value1}, Second Value: ${value2}`);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter First Value"
        value={value1}
        onChange={(e) => setValue1(e.target.value)} //Controlled Components & Event Handling in React
      />
      <br />
      <input
        type="text"
        placeholder="Enter Second Value"
        value={value2}
        onChange={(e) => setValue2(e.target.value)}
      />
      <br />
      <button onClick={showAlert}>Show Alert</button>
    </div>
  );
};

export default CheckBox;
