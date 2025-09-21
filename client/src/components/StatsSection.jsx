import React from "react";
import "./StatsSection.css";

const StatsSection = () => {
  return (
    <section className="stats">
      <div className="stats-container">
        <div className="stat-card">
          <h3>30,000+</h3>
          <p>Graduated Students</p>
        </div>
        <div className="stat-card">
          <h3>15,000+</h3>
          <p>Undergraduate Students</p>
        </div>
        <div className="stat-card">
          <h3>5,000+</h3>
          <p>Postgraduate Students</p>
        </div>
        <div className="stat-card">
          <h3>15+</h3>
          <p>Academic Courses</p>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
