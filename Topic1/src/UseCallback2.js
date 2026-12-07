import React from "react";  

const UseCallback2 = ({ onRefresh }) => {
  console.log("child rendered");
  return (
    <div>
      <h3>User List</h3>
      <button onClick={onRefresh}>Refresh Users</button>
    </div>
  );
};

export default UseCallback2;
