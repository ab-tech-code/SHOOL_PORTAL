import React from "react";
import "./WelcomeSection.css";
import Img from "../assets/img/VCImage.jpeg";

const WelcomeSection = () => {
  return (
    <section className="welcome">
      <div className="welcome-container">
        <img className="vc-image" src={Img} alt="Vice Chancellor" />
        <div className="welcome-text">
          <h2>🎓 A Message from the Vice Chancellor</h2>
          <p className="quote">
            “At UniAbuja, we believe in inclusive leadership, academic
            excellence, and empowering every student to reach their full
            potential.”
          </p>
          <p className="vc-name">
            <strong>— Prof. Aisha Maikudi</strong>
            <br /> Vice Chancellor
          </p>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
