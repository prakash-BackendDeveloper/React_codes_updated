import { useState } from "react";
import InputField from "./InputField";

const DynamicForm = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(form));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <InputField
        label="Email"
        type="email"
        placeholder="Enter email"
        value={form.email}
        onChange={handleChange}
        name="email"
      />
      <InputField
        label="Password"
        type="password"
        placeholder="Enter password"
        value={form.password}
        onChange={handleChange}
        name="password"
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default DynamicForm;
