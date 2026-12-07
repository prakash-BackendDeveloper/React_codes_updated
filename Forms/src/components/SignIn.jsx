import { useState } from "react";

const SignIn = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleUserNameInput = (e) => {
    setUsername(e.target.value);
  };
  const handlePasswordInput = (e) => {
    setPassword(e.target.value);
  };
  const handleSignIn = () => {
    console.log({ username, password });
  };
  return (
    <>
      <h2>Sign In</h2>
      <div>
        <div className="field">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            onChange={handleUserNameInput}
          />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={handlePasswordInput}
          />
        </div>
        <div className="field btn-field">
          <button onClick={handleSignIn}>SignIn</button>
        </div>
      </div>
    </>
  );
};

export default SignIn;
