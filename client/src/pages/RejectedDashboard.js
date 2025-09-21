import React from 'react';
import './StudentDashboard.css'; // Can reuse some styles

const RejectedDashboard = () => {
  return (
    <div className="dashboard-container">
      <h2>Admission Status: Rejected</h2>
      <div className="status-box rejected-box">
        <p>
          We regret to inform you that your application for admission has been
          declined at this time.
        </p>
        <p>
          This decision does not reflect on your potential, and we encourage
          you to explore other opportunities. We wish you the best in your
          academic journey.
        </p>
        <p>
          If you have any questions, please contact the admissions office.
        </p>
      </div>
    </div>
  );
};

export default RejectedDashboard;
