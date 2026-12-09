import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import DynamicForm from "./DynamicForm";

const List = () => {
  return (
    <ul>
      <li>Detail 1</li>
      <li>Detail 2</li>
      <li>Detail 3</li>
      <li>Detail 4</li>
    </ul>
  );
};

const Home = (props) => {
  let name = "Kishore";
  return (
    <div style={{ margin: "30px", padding: "20px" }}>
      <h3>{name}</h3>
      <h2>
        Hello - {props.name} {props.lastName}
      </h2>
      <List />
      <button>Submit</button>
    </div>
  );
};

const Home1 = () => {
  return <p>Hello World</p>;
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  // <div>
  //   Hello world
  //   <button>Submit</button>
  //   <Home1 />
  //   <Home name="Rajesh" lastName="kumar" />
  //   <Home name="Kevin" lastName="Christopher" />
  //   <Home name="Krishna" lastName="Raj" />
  //   {/* <DynamicForm /> */}
  // </div>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
