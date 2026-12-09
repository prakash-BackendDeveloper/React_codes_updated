// DOM (Document Object Model) is a tree-like structure of your HTML.

// JavaScript uses the DOM to:
// Read HTML elements
// Change text / styles
// Add or remove elements
// Handle events (click, input, etc.)

// ---------

//get element by ID -  Select ONE element

// const heading = document.getElementById("title");

// heading.textContent = "DOM is Easy!";
// heading.style.color = "red";

// ---------

//get elements by class name - Select MULTIPLE elements

// const boxes = document.getElementsByClassName("box");

// boxes[0].style.color = "green";
// boxes[1].style.color = "orange";

//---------

//get elements by tag name - Select MULTIPLE elements

// const paragraphs = document.getElementsByTagName("p");

// for (let i = 0; i < paragraphs.length; i++) {
//   paragraphs[i].style.backgroundColor = "lightgray";
// }

//---------
//query selector - Select FIRST matching element
// const firstPara = document.querySelector(".box");
// firstPara.style.fontSize = "30px";

//---------
//query selector all - Select ALL matching elements
// const allBoxes = document.querySelectorAll(".box");
// allBoxes.forEach((box) => {
//   box.style.border = "2px solid blue";
// });

//--------- // Hover Effect
// btn.addEventListener("mouseover", () => {
//   btn.style.backgroundColor = "yellow";
// });

// btn.addEventListener("mouseout", () => {
//   btn.style.backgroundColor = "";
// });

// -------- Input Event Handling
// const input = document.getElementById("name");

// input.addEventListener("keyup", (event) => {
//   document.getElementById("output").textContent = event.target.value;
// });

//--------- // Form Submission Handling
// const form = document.getElementById("myForm");

// form.addEventListener(
//   "submit",
//   (e) => {
//     e.preventDefault();
//     alert("Form Submitted");
//   },
//   { once: true }
// );

// form.addEventListener(
//   "reset",
//   function () {
//     console.log("Form reset");
//   },
//   { once: true }
// );

//--------- // Different Input Events
// const input = document.getElementById("name");
// input.addEventListener(
//   "input",
//   () => {
//     console.log("Typing...");
//   },
//   { once: true }
// );

// input.addEventListener(
//   "change",
//   () => {
//     console.log("Value changed");
//   },
//   { once: true }
// );

// input.addEventListener(
//   "focus",
//   function () {
//     console.log("Input focused");
//   },
//   { once: true }
// );

// input.addEventListener(
//   "blur",
//   function () {
//     console.log("Input left:", this.value);
//   },
//   { once: true }
// );
// window.addEventListener(
//   "scroll",
//   () => {
//     console.log("Scrolling...");
//   },
//   { once: true }
// );

// -----
// classList add, remove, contains, toggle
// const container = document.getElementById("ptags");

// container.addEventListener("click", (e) => {
//   if (e.target.classList.contains("box")) {
//     console.log("Box clicked:", e.target.textContent);
//     e.target.remove();
//   }
// });

// toggle
// const container1 = document.getElementById("ptags");

// container1.addEventListener("click", (e) => {
//   if (e.target.classList.contains("box")) {
//     e.target.classList.toggle("active");
//   }
// });
