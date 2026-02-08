import React from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import "./cssfiles/layout.css";

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login"; 
  };

  return (
    <div className="app-container">

      <aside className="sidebar">
        <h2 className="logo">CRM App</h2>

        <ul className="menu">
          <li className={location.pathname === "/" ? "active" : ""}>
            <Link to="/">Dashboard</Link>
          </li>

          <li className={location.pathname === "/leads" ? "active" : ""}>
            <Link to="/leads">Leads</Link>
          </li>

          <li className={location.pathname === "/companies" ? "active" : ""}>
            <Link to="/companies">Companies</Link>
          </li>

          <li className={location.pathname === "/tasks" ? "active" : ""}>
            <Link to="/tasks">Tasks</Link>
          </li>
        </ul>
      </aside>

     
      <div className="main-content">

     
        <header className="topbar">
          <div className="user-info">
            Welcome, <strong>{user?.name || "User"}</strong>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <section className="page-content">
          <Outlet />
        </section>

      </div>
    </div>
  );
};

export default Layout;
