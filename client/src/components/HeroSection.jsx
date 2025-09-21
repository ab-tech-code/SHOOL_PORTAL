import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./HeroSection.css";

import Img1 from "../assets/img/heroImage1.jpeg";
import Img2 from "../assets/img/heroImage2.jpg";
import Img3 from "../assets/img/heroImage3.webp";

const HeroSection = () => {
  const slides = [
    {
      image: Img1,
      title: "We give quality education",
      desc: "At the University of Abuja, we are committed to academic excellence and producing graduates who are problem solvers and innovators.",
    },
    {
      image: Img2,
      title: "1 University for National Unity",
      desc: "Our diverse community unites students from all backgrounds, fostering peace, collaboration, and national development.",
    },
    {
      image: Img3,
      title: "University of Abuja - Empowering the future",
      desc: "We prepare students with the knowledge and skills to meet the challenges of tomorrow and make meaningful contributions to society.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="hero">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-overlay">
            <h1>{slide.title}</h1>
            <p>{slide.desc}</p>
            <button className="hero-btn"><Link to="/register">Apply Now</Link> </button>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="hero-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
