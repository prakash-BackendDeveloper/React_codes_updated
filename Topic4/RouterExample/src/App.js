import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Users from "./Users";
import UserDetails from "./UserDetails";
import FormValidations from "./FormValidations";
import FormValidation1 from "./FormValidation1";
import Main from "./Main";
import { useState } from "react";
import EventHandling from "./EventHandling";

function App() {
  const [name, setName] = useState();
  return (
    <div>
      {/* <Main /> */}

      {/* : is used to define a route parameter (dynamic value). :1, :ab, etc. */}
      {/* <h1>Simple React Routing Project</h1>

      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link> | <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/users" element={<Users />}>
          <Route path=":id" element={<UserDetails />} />{" "}
        </Route>
      </Routes> */}
      <FormValidations />

      {/* <FormValidation1 name="hi" /> */}
      {/* <FormValidation1 name={name} /> */}
      {/* <EventHandling /> */}
    </div>
  );
}

export default App;
