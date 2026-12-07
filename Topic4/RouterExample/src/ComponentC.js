import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const ComponentC = () => {
  const { user, setUser } = useContext(UserContext);
  return (
    <div>
      <h2>Component C</h2>
      <p>User: {user}</p>
      <button onClick={() => setUser("Jane")}>Change User</button>
    </div>
  );
};

export default ComponentC;
