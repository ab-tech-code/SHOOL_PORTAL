import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import Img from "../assets/img/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo side */}
        <div className="logo-box">
          <img src={Img} alt="University Logo" className="logo-img" />
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <div className={`bar ${isOpen ? "open" : ""}`}></div>
          <div className={`bar ${isOpen ? "open" : ""}`}></div>
          <div className={`bar ${isOpen ? "open" : ""}`}></div>
        </div>

        {/* Links side */}
        <nav className={`nav-links ${isOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={handleNavClick}>Home</NavLink>
          <NavLink to="/about" onClick={handleNavClick}>About</NavLink>
          <NavLink to="/admissions" onClick={handleNavClick}>Admissions</NavLink>
          <NavLink to="/contact" onClick={handleNavClick}>Contact</NavLink>
          <NavLink to="/register" onClick={handleNavClick}>Register</NavLink>

          {/* Distinct portals */}
          <NavLink to="/student/Login" className="portal" onClick={handleNavClick}>
            Student Portal
          </NavLink>
          <NavLink to="/admin/Login" className="portal" onClick={handleNavClick}>
            Admin Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
