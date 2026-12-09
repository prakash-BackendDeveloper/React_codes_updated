const form = document.getElementById("registrationForm");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const age = document.getElementById("age");
const terms = document.getElementById("terms");
const feedback = document.getElementById("feedback");

const successMessage = document.getElementById("successMessage");

const summary = document.getElementById("summary");

const charCount = document.getElementById("charCount");

// Character Counter
feedback.addEventListener("input", () => {
  charCount.innerText = feedback.value.length + " characters";
});

// Form Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  clearErrors();

  let isValid = true;

  // Full Name Validation
  if (fullname.value.trim().length < 3) {
    showError(fullname, "nameError", "Minimum 3 characters required");

    isValid = false;
  }

  // Email Validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.value)) {
    showError(email, "emailError", "Enter valid email");

    isValid = false;
  }

  // Password Validation
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (!passwordPattern.test(password.value)) {
    showError(
      password,
      "passwordError",
      "Password must contain uppercase, lowercase, number and minimum 8 characters",
    );

    isValid = false;
  }

  // Confirm Password
  if (password.value !== confirmPassword.value) {
    showError(
      confirmPassword,
      "confirmPasswordError",
      "Passwords do not match",
    );

    isValid = false;
  }

  // Age Validation
  if (age.value < 18 || age.value > 60) {
    showError(age, "ageError", "Age must be between 18 and 60");

    isValid = false;
  }

  // Skills Validation
  const skills = document.querySelectorAll(".skill:checked");

  if (skills.length === 0) {
    document.getElementById("skillsError").innerText =
      "Select at least one skill";

    isValid = false;
  }

  // Terms Validation
  if (!terms.checked) {
    document.getElementById("termsError").innerText =
      "Accept Terms & Conditions";

    isValid = false;
  }

  // Stop form submission
  if (!isValid) {
    return;
  }

  // Success Message
  successMessage.innerText = "Form submitted successfully!";

  // Selected Skills
  let selectedSkills = [];

  skills.forEach((skill) => {
    selectedSkills.push(skill.value);
  });

  // Selected Gender
  const gender = document.querySelector('input[name="gender"]:checked');

  // Show Summary
  summary.innerHTML = `
    <h3>Submitted Details</h3>

    <p><strong>Name:</strong>
    ${fullname.value}</p>

    <p><strong>Email:</strong>
    ${email.value}</p>

    <p><strong>Age:</strong>
    ${age.value}</p>

    <p><strong>Gender:</strong>
    ${gender ? gender.value : ""}</p>

    <p><strong>Country:</strong>
    ${document.getElementById("country").value}</p>

    <p><strong>Skills:</strong>
    ${selectedSkills.join(", ")}</p>

    <p><strong>Feedback:</strong>
    ${feedback.value}</p>
  `;

  // Reset Form
  form.reset();

  // Reset Character Count
  charCount.innerText = "0 characters";
});

// Show Error Function
function showError(input, errorId, message) {
  input.classList.add("invalid");

  document.getElementById(errorId).innerText = message;
}

// Clear Errors Function
function clearErrors() {
  const errors = document.querySelectorAll(".error");

  errors.forEach((error) => {
    error.innerText = "";
  });

  const inputs = document.querySelectorAll("input, textarea, select");

  inputs.forEach((input) => {
    input.classList.remove("invalid");
  });

  successMessage.innerText = "";
}
