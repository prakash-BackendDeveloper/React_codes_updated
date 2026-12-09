import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import AddApplication from "./pages/AddApplication";
import ApplicationDetails from "./pages/ApplicationDetails";
import Applications from "./pages/Applications";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/applications/new" element={<AddApplication />} />
        <Route path="/applications/:id" element={<ApplicationDetails />} />
        <Route path="/applications/:id/edit" element={<AddApplication />} />
      </Route>
    </Routes>
  );
}

export default App;
