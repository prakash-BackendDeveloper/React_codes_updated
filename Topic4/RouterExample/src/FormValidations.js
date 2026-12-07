import React, { useState } from "react";

const Formvalidations = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    phone: "",
    date: "",
    gender: "",
    country: "",
    message: "",
    skills: [],
    range: "",
    color: "",
    url: "",
    time: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleName = (e) => {
    let value = e.target.value;
    console.log(value);
    setForm({ ...form, name: value });
    if (value.length < 3) {
      setErrors({ ...errors, name: "Name must be at least 3 characters long" });
    } else {
      setErrors({ ...errors, name: "" });
    }
  };

  const handleEmail = (e) => {
    let value = e.target.value;
    setForm({ ...form, email: value });
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setErrors({ ...errors, email: "Please enter a valid email address" });
    } else {
      setErrors({ ...errors, email: "" });
    }
  };

  const handlePassword = (e) => {
    let value = e.target.value;
    setForm({ ...form, password: value });
    if (value.length < 6) {
      setErrors({
        ...errors,
        password: "Password must be at least 6 characters long",
      });
    } else {
      setErrors({ ...errors, password: "" });
    }
  };

  const handleConfirmPassword = (e) => {
    let value = e.target.value;
    setForm({ ...form, confirmPassword: value });
    if (value !== form.password) {
      setErrors({ ...errors, confirmPassword: "Passwords do not match" });
    } else {
      setErrors({ ...errors, confirmPassword: "" });
    }
  };

  const handleAge = (e) => {
    let value = e.target.value;
    setForm({ ...form, age: value });
    if (value < 18 || value > 100) {
      setErrors({ ...errors, age: "Please enter a valid age" });
    } else {
      setErrors({ ...errors, age: "" });
    }
  };
  const handlePhone = (e) => {
    let value = e.target.value;
    setForm({ ...form, phone: value });
    // const phoneRegex = /^\d{10}$/;
    if (value.length !== 10) {
      setErrors({ ...errors, phone: "Please enter a valid phone number" });
    } else {
      setErrors({ ...errors, phone: "" });
    }
  };
  const handleDate = (e) => {
    let value = e.target.value;
    setForm({ ...form, date: value });
    if (!value) {
      setErrors({ ...errors, date: "Please select a date" });
    } else {
      setErrors({ ...errors, date: "" });
    }
  };
  const handleGender = (e) => {
    let value = e.target.value;
    setForm({ ...form, gender: value });
    if (!value) {
      setErrors({ ...errors, gender: "Please select a gender" });
    } else {
      setErrors({ ...errors, gender: "" });
    }
  };
  const handleCountry = (e) => {
    let value = e.target.value;
    setForm({ ...form, country: value });
    if (!value) {
      setErrors({ ...errors, country: "Please select a country" });
    } else {
      setErrors({ ...errors, country: "" });
    }
  };
  const handleSkills = (e) => {
    let value = e.target.value;
    console.log(value);
    let updatedSkills = [...form.skills];
    if (e.target.checked) {
      console.log(e.target.checked);
      updatedSkills.push(value);
    }
    setForm({ ...form, skills: updatedSkills });

    if (updatedSkills.length === 0) {
      setErrors({ ...errors, skills: "Please select at least one skill" });
    } else {
      setErrors({ ...errors, skills: "" });
    }
  };

  const handleRange = (e) => {
    let value = e.target.value;
    setForm({ ...form, range: value });
    if (!value) {
      setErrors({ ...errors, range: "Please select a range" });
    } else {
      setErrors({ ...errors, range: "" });
    }
  };
  const handleColor = (e) => {
    let value = e.target.value;
    setForm({ ...form, color: value });
    if (!value) {
      setErrors({ ...errors, color: "Please select a color" });
    } else {
      setErrors({ ...errors, color: "" });
    }
  };
  const handleUrl = (e) => {
    let value = e.target.value;
    setForm({ ...form, url: value });
    const urlRegex =
      /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    if (!urlRegex.test(value)) {
      setErrors({ ...errors, url: "Please enter a valid URL" });
    } else {
      setErrors({ ...errors, url: "" });
    }
  };
  const handleTime = (e) => {
    let value = e.target.value;
    setForm({ ...form, time: value });
    if (!value) {
      setErrors({ ...errors, time: "Please select a time" });
    } else {
      setErrors({ ...errors, time: "" });
    }
  };
  const handleMessage = (e) => {
    let value = e.target.value;
    setForm({ ...form, message: value });
    if (value.length < 10) {
      setErrors({
        ...errors,
        message: "Message must be at least 10 characters long",
      });
    } else {
      setErrors({ ...errors, message: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      setSuccess("");
      // Add form submission logic here
    }
    setSuccess("Form submitted successfully!");
    setSubmittedData(form);
  };

  const isFormValid = () => {
    return (
      form.name.length > 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
      form.password.length >= 6 &&
      form.confirmPassword === form.password &&
      form.age >= 18 &&
      form.age <= 100 &&
      form.phone.length === 10 &&
      form.date &&
      form.gender &&
      form.country &&
      form.skills.length > 0 &&
      form.range &&
      form.color &&
      form.url &&
      form.time &&
      form.message.length >= 10
    );
  };

  return (
    <div>
      <h1>Form Validations</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="Full Name">Full Name:</label>
        <input
          type="text"
          name="Full Name"
          id="Full Name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleName}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        <br />
        <br />

        <label htmlFor="Email">Email:</label>
        <input
          type="email"
          name="Email"
          id="Email"
          placeholder="Email"
          value={form.email}
          onChange={handleEmail}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        <br />
        <br />

        <label htmlFor="Password">Password:</label>
        <input
          type="password"
          name="Password"
          id="Password"
          placeholder="Password"
          value={form.password}
          onChange={handlePassword}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        <br />
        <br />

        <label htmlFor="Confirm Password">Confirm Password:</label>
        <input
          type="password"
          name="Confirm Password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleConfirmPassword}
        />
        {errors.confirmPassword && (
          <p style={{ color: "red" }}>{errors.confirmPassword}</p>
        )}
        <br />
        <br />

        <label htmlFor="Age">Age:</label>
        <input
          type="number"
          name="Age"
          placeholder="Age"
          value={form.age}
          onChange={handleAge}
        />
        {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
        <br />
        <br />
        <label htmlFor="Phone">Phone:</label>
        <input
          type="tel"
          name="Phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handlePhone}
        />
        {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
        <br />
        <br />

        <label htmlFor="date"> Date : </label>
        <input
          type="date"
          name="date"
          placeholder="Enter the date"
          value={form.date}
          min="2020-01-01"
          max="2025-12-31"
          onChange={handleDate}
        />
        {errors.date && <p style={{ color: "red" }}>{errors.date}</p>}
        <br />
        <br />

        <label htmlFor="gender"> Gender : </label>
        <input
          type="radio"
          name="gender"
          value="male"
          id="male"
          onChange={handleGender}
        />
        <label htmlFor="male">Male</label>

        <input
          type="radio"
          id="female"
          name="gender"
          value="female"
          onChange={handleGender}
        />
        <label htmlFor="female">Female</label>
        {errors.gender && <p style={{ color: "red" }}>{errors.gender}</p>}
        <br />
        <br />

        <label htmlFor="country"> Country : </label>
        <select
          name="country"
          id="country"
          onChange={handleCountry}
          value={form.country}
        >
          <option value="" disabled>
            Select Country
          </option>
          <option value="USA">USA</option>
          <option value="India">India</option>
          <option value="UK">UK</option>
          <option value="Australia">Australia</option>
        </select>
        {errors.country && <p style={{ color: "red" }}>{errors.country}</p>}
        <br />
        <br />
        <label htmlFor="skills"> Skills : </label>
        <div>
          <input type="checkbox" value="JavaScript" onChange={handleSkills} />
          Javascript
          <input type="checkbox" value="Python" onChange={handleSkills} />
          Python
          <input type="checkbox" value="Java" onChange={handleSkills} /> Java
          <input type="checkbox" value="C++" onChange={handleSkills} /> C++
        </div>
        {errors.skills && <p style={{ color: "red" }}>{errors.skills}</p>}

        <br />
        <br />

        <label htmlFor="range"> Range : </label>
        <input
          type="range"
          name="range"
          min="0"
          max="100"
          value={form.range}
          onChange={handleRange}
        />
        {errors.range && <p style={{ color: "red" }}>{errors.range}</p>}
        <br />
        <br />
        <label htmlFor="color"> Color : </label>
        <input
          type="color"
          name="color"
          value={form.color}
          onChange={handleColor}
        />
        {errors.color && <p style={{ color: "red" }}>{errors.color}</p>}
        <br />
        <br />
        <label htmlFor="url"> URL : </label>
        <input
          type="url"
          name="url"
          placeholder="Enter URL"
          value={form.url}
          onChange={handleUrl}
        />
        {errors.url && <p style={{ color: "red" }}>{errors.url}</p>}
        <br />
        <br />
        <label htmlFor="time"> Time : </label>
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleTime}
        />
        {errors.time && <p style={{ color: "red" }}>{errors.time}</p>}
        <br />
        <br />
        <label htmlFor="message"> Message : </label>
        <textarea
          name="message"
          placeholder="Enter your message"
          value={form.message}
          onChange={handleMessage}
        />
        {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
        <br />
        <br />
        <button type="submit" disabled={!isFormValid()}>
          Submit
        </button>
      </form>

      {success && <p style={{ color: "green" }}>{success}</p>}
      {submittedData && (
        <div>
          <h2>Submitted Data:</h2>
          <p>
            <b>Name : </b> {submittedData.name}
          </p>
          <p>
            <b>Email : </b> {submittedData.email}
          </p>
          <p>
            <b>Age : </b> {submittedData.age}
          </p>
          <p>
            <b>Phone : </b> {submittedData.phone}
          </p>
          <p>
            <b>Date : </b> {submittedData.date}
          </p>
          <p>
            <b>Gender : </b> {submittedData.gender}
          </p>
          <p>
            <b>Country : </b> {submittedData.country}
          </p>
          <p>
            <b>Skills : </b> {submittedData.skills.join(", ")}
          </p>
          <p>
            <b>Range : </b> {submittedData.range}
          </p>
          <p>
            <b>Color : </b> {submittedData.color}
          </p>
          <p>
            <b>URL : </b> {submittedData.url}
          </p>
          <p>
            <b>Time : </b> {submittedData.time}
          </p>
          <p>
            <b>Message : </b> {submittedData.message}
          </p>
        </div>
      )}
    </div>
  );
};

export default Formvalidations;
