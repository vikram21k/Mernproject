import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./Layout";
import Signup from "./signup";
import Login from "./login";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Companies from "./pages/Companies";
import Tasks from "./pages/Tasks";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Routes>

     
      <Route
        path="/"
        element={
          user ? <Layout /> : <Navigate to="/signup" />
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="leads" element={<Leads />} />
        <Route path="companies" element={<Companies />} />
        <Route path="tasks" element={<Tasks />} />
      </Route>

      
      <Route
        path="/login"
        element={
          user ? <Navigate to="/" /> : <Login />
        }
      />

     
      <Route
        path="/signup"
        element={
          user ? <Navigate to="/" /> : <Signup />
        }
      />

      
      <Route
        path="*"
        element={
          <Navigate to={user ? "/" : "/signup"} />
        }
      />

    </Routes>
  );
}

export default App;
