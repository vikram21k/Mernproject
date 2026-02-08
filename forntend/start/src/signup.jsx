import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./cssfiles/signup.css";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/api/users/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      });

      if (!res.ok) throw new Error("Network error");

      const data = await res.json();

      if (data.success) {
        alert(data.message);
        navigate("/login");
      } else {
        alert(data.message);
      }

    } catch (err) {
      console.error(err);
      alert("Backend not running or server error");
    }

    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Create Account</h2>

        <form onSubmit={handleSubmit} className="signup-form">

          <input
            className="signup-input"
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            className="signup-input"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="signup-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="signup-btn" type="submit">
            Sign Up
          </button>

        </form>

        <Link className="signup-link" to="/login">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
};

export default Signup;
