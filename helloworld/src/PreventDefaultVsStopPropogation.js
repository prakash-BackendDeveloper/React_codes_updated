// Both are event methods, but they do different things.

// Method	Purpose
// preventDefault()	Stops the browser's default behavior
// stopPropagation()	Stops the event from bubbling up to parent elements
// 1. preventDefault()

// Used when you want to stop the browser's default action.

// Example: Form Submit
// const handleSubmit = (e) => {
//   e.preventDefault();
//   console.log("Form submitted");
// };

// <form onSubmit={handleSubmit}>
//   <button type="submit">Submit</button>
// </form>

// Without preventDefault():

// Form submits
// Page refreshes

// With preventDefault():

// No page refresh
// Your React code runs normally
// Another Example: Link
// <a
//   href="https://google.com"
//   onClick={(e) => e.preventDefault()}
// >
//   Google
// </a>

// Clicking the link won't navigate to Google.

// 2. stopPropagation()

// Used to stop the event from reaching parent elements.

// Example
// <div onClick={() => console.log("Parent")}>
//   <button onClick={() => console.log("Child")}>
//     Click
//   </button>
// </div>

// Click the button:

// Child
// Parent

// Why?

// Because click events bubble up from child to parent.

// With stopPropagation()
// <div onClick={() => console.log("Parent")}>
//   <button
//     onClick={(e) => {
//       e.stopPropagation();
//       console.log("Child");
//     }}
//   >
//     Click
//   </button>
// </div>

// Output:

// Child

// Parent handler won't run.