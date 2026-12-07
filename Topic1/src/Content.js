import React from "react";

const Content = () => {
  const handleChange = () => {
    const names = ["kevin", "john", "doe", "smith"];
    const name = names[Math.floor(Math.random() * names.length)];
    return name;
  };

  return (
    <main>
      <p>{handleChange()}</p>
    </main>
  );
};

export default Content;
