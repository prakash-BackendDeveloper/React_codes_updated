import React from "react";
import { useState } from "react";
import { UserContext } from "./UserContext";
import ComponentA from "./ComponentA";

const Main = () => {
  const [user, setUser] = useState("John");
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <div>
        <ComponentA />
      </div>
    </UserContext.Provider>
  );
};

export default Main;
