import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ProductLists from "./components/ProductLists.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>{/* <App /> */ <ProductLists />}</StrictMode>,
);

// Y use Strict Mode in React?
// 1. Finds bugs early: Strict Mode helps identify potential issues in your code during development, such as deprecated APIs, unsafe lifecycle methods, and unexpected side effects. It provides warnings in the console, allowing you to catch and fix problems before they become bugs in production.
// 2. Encourages best practices: Strict Mode promotes the use of modern React features and discourages the use of legacy patterns. It helps you write cleaner and more maintainable code by highlighting areas that may lead to future issues.
// 3. Improves performance: By identifying and warning about potential performance pitfalls, Strict Mode can help you optimize your application and ensure it runs efficiently.
