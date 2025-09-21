import React from "react";
import "./Footer.css";
import Logo from "../assets/img/logo.png"; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* University Info with Logo */}
        <div className="footer-col footer-logo-col">
          <img src={Logo} alt="University of Abuja Logo" className="footer-logo" />
          <p>
            Shaping the future through knowledge, innovation, and excellence.
          </p>
          <p>
            © {new Date().getFullYear()} University of Abuja. All Rights Reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/research">Research</a></li>
            <li><a href="/admissions">Admissions</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>Email: info@uniabuja.edu.ng</p>
          <p>Phone: +234 800 123 4567</p>
          <p>Address: University of Abuja, Abuja, Nigeria</p>
        </div>

        {/* Social Media */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
