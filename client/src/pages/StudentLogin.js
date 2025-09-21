import React, { useState, useEffect } from "react";
import axios from "axios";
import "./StudentLogin.css";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/img/logo.png";
const StudentLogin = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const role = localStorage.getItem("userRole");
    if (token && role === "student") {
      navigate("/student/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/student",
        credentials
      );
      localStorage.setItem("authToken", res.data.token);
      localStorage.setItem("userRole", res.data.role);
      navigate("/student/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="student-login-page">
      {/* Left side with slider */}
      <div className="login-slider">
        <div className="overlay">
          <h2>Welcome Back, Student!</h2>
          <p>Access your portal to manage courses, results, and more.</p>
        </div>
      </div>

      {/* Right side login form */}
      <div className="student-login-container">
        <img src={logo} alt="School Logo" className="school-logo" />
        <h2>Student Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Student Email"
            value={credentials.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
          {error && <p className="error">{error}</p>}
        </form>
        <p className="register-link">
          New student? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default StudentLogin;
