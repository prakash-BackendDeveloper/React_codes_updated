import React from "react";
import { useState } from "react";

const EventHandling = () => {
  const [hover, setHover] = useState(false);
  const handleClick = () => {
    alert("Button Clicked");
  };
  const handleDoubleClick = () => {
    alert("Button Double Clicked");
  };
  const handleKeyDown = (event) => {
    console.log("Key Pressed: ", event.key);
  };
  const handleKeyUp = (event) => {
    console.log("Key Released: ", event.key);
  };

  return (
    <div>
      <button onClick={handleClick}>Click me</button>
      <button onDoubleClick={handleDoubleClick}>Double Click me</button>
      <span
        onMouseEnter={() => setHover(true)}
        style={{ color: hover ? "red" : "black" }}
      >
        Hover me
      </span>
      <h1
        onMouseLeave={() => setHover(true)}
        style={{ color: hover ? "green" : "black" }}
      >
        Hover and Click Events
      </h1>
      <input
        type="text"
        onKeyDown={handleKeyDown}
        placeholder="Type something"
      />
      <input type="text" onKeyUp={handleKeyUp} placeholder="Type something" />
    </div>
  );
};

export default EventHandling;
