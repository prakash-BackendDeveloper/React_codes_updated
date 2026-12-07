import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );

      setUsers(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const createUser = async () => {
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        {
          name: "Prakash",
          email: "prakash@gmail.com",
        },
      );

      setUsers([...users, res.data]);

      console.log("Created:", res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const updateUser = async () => {
    try {
      const res = await axios.put(
        "https://jsonplaceholder.typicode.com/users/1",
        {
          name: "Updated Name",
          email: "new@gmail.com",
        },
      );
      setUsers(
        users.map((user) => (user.id === 1 ? { ...user, ...res.data } : user)),
      );

      console.log("Updated:", res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async () => {
    try {
      await axios.delete("https://jsonplaceholder.typicode.com/users/1");

      setUsers(users.filter((user) => user.id !== 1));

      console.log("Deleted");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <h1>Axios Users Example</h1>

          <button onClick={createUser}>Create User</button>
          <button onClick={updateUser}>Update User</button>
          <button onClick={deleteUser}>Delete User</button>

          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
