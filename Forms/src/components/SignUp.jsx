// import { useState } from "react";

// const SignUp = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const handleEmailInput = (e) => {
//     setEmail(e.target.value);
//   };
//   const handleUserNameInput = (e) => {
//     setUsername(e.target.value);
//   };
//   const handlePasswordInput = (e) => {
//     setPassword(e.target.value);
//   };
//   const handleRegistration = () => {
//     console.log({ name, email, username, password });
//   };
//   return (
//     //React Fragment wrap
//     //React-dom

//     <>
//       <h2>Sign Up</h2>
//       <div>
//         <div className="field">
//           <label>Name</label>
//           <input
//             type="text"
//             placeholder="Enter Name"
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>
//         <div className="field">
//           <label>Email</label>
//           <input
//             type="email"
//             placeholder="Enter email"
//             onChange={handleEmailInput}
//           />
//         </div>
//         <div className="field">
//           <label>Username</label>
//           <input
//             type="text"
//             placeholder="Enter username"
//             onChange={handleUserNameInput}
//           />
//         </div>
//         <div className="field">
//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="Enter password"
//             onChange={handlePasswordInput}
//           />
//         </div>
//         <div className="field btn-field">
//           <button onClick={handleRegistration}>Register</button>
//         </div>
//       </div>
//     </>
//   );
// };
// export default SignUp;

import { useState } from "react";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    userName: "", 
    password: "",
  });

  const handleFormInput = (e) => {
    console.log(e.target);
    console.log(e.target.id);
    console.log(e.target.id, e.target.value);
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  const handleRegistration = () => {
console.log(form);
  };

  return (
    <>
      <h2>Sign Up</h2>
      <div>
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            id="name"
            onChange={handleFormInput}
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter email"
            onChange={handleFormInput}
          />
        </div>
        <div className="field">
          <label>Username</label>
          <input
            type="text"
            id="userName"
            placeholder="Enter username"
            onChange={handleFormInput}
          />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
            onChange={handleFormInput}
          />
        </div>
        <div className="field btn-field">
          <button onClick={handleRegistration}>Register</button>
        </div>
      </div>
    </>
  );
};

export default SignUp;

/*
import { useState } from "react";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });

  const handleFormInput = (fieldname) => (e) => {
    // form[fieldname] = e.target.value;
    setForm({
      ...form,
      [fieldname]: e.target.value,
    });
  };

  // const handleFormInput = function (fieldname) {
  //   console.log(fieldname);
  //   return function (e) {
  //     console.log(fieldname, e.target.value);
  //     setForm({ ...form, [fieldname]: e.target.value});
  //   };
  // };
  const handleRegistration = () => {
    console.log(form);
  };

  return (
    <>
      <h2>Sign Up</h2>
      <div>
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            onChange={handleFormInput("name")}
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            onChange={handleFormInput("email")}
          />
        </div>
        <div className="field">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            onChange={handleFormInput("username")}
          />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={handleFormInput("password")}
          />
        </div>
        <div className="field btn-field">
          <button onClick={handleRegistration}>Register</button>
        </div>
      </div>
    </>
  );
};


export default SignUp;
*/
/*
import { useState } from "react";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });

  const handleFormInput = (fieldname) => (e) => {
    // form[fieldname] = e.target.value;
    setForm({
      ...form,
      [fieldname]: e.target.value,
    });
  };

  // const handleFormInput = function (fieldname) {
  //   console.log(fieldname);
  //   return function (e) {
  //     console.log(fieldname, e.target.value);
  //     setForm({ ...form, [fieldname]: e.target.value });
  //   };
  // };
  const handleRegistration = () => {
    console.log(form);
  };

  return (
    <>
      <h2>Sign Up</h2>
      <div>
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            onChange={handleFormInput("name")}
          />
          {form.name}
        </div>
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            onChange={handleFormInput("email")}
          />
          {form.email}
        </div>
        <div className="field">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            onChange={handleFormInput("username")}
          />
          {form.username}
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={handleFormInput("password")}
          />
          {form.password}
        </div>
        <div className="field btn-field">
          <button onClick={handleRegistration}>Register</button>
        </div>
      </div>
    </>
  );
};

export default SignUp;
*/
