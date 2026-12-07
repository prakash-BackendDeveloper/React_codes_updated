import React from "react";

const FormValidation1 = ({ name = "Hello" }) => {
  return (
    <div>
      <h2>Form Validation 1</h2>
      <p>Name: {name}</p>
      <input defaultValue={name}  />
    </div>
  );
};

export default FormValidation1;
