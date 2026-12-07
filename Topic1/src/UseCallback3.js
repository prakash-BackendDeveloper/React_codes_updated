import React, { memo } from "react";

const UseCallback3 = ({ onRefresh }) => {
  console.log("child rendered from useCallback3");

  return (
    <div>
      <h3>User List</h3>
      <button onClick={onRefresh}>Refresh Users</button>
    </div>
  );
};

export default memo(UseCallback3);
