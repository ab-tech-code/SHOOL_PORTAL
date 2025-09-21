import React from 'react';
import './StudentDashboard.css';

const AdmittedDashboard = ({ student }) => {
  return (
    <div className="dashboard-container">
      <h2>Welcome, {student.fullName}</h2>

      <div className="status-box">
        <strong>Admission Status:</strong> {student.status}
      </div>

      <div className="congrats-box">
        🎉 Congratulations, {student.fullName}! You have been admitted.
      </div>

      <section>
        <h3>📄 Admission Letter</h3>
        <button>Download PDF</button>
      </section>

      <section>
        <h3>💰 School Fees</h3>
        <ul>
          <li>Tuition: ₦150,000</li>
          <li>Library: ₦10,000</li>
          <li>Medical: ₦5,000</li>
          <li>Hostel: ₦50,000</li>
        </ul>
        <button>Upload Proof of Payment</button>
      </section>

      <section>
        <h3>📚 Course/Class Info</h3>
        <p>Department: {student.preferredCourse}</p>
        <p>Assigned Class: {student.admissionLevel}</p>
      </section>

      <section>
        <h3>📝 Next Steps</h3>
        <ul>
          <li>Submit medical clearance</li>
          <li>Upload original documents</li>
          <li>Attend orientation on Sept 20</li>
        </ul>
      </section>

      <section>
        <h3>👤 Profile</h3>
        <button>Update Personal Details</button>
      </section>

      <section>
        <h3>📞 Support</h3>
        <p>Contact: +234-800-123-4567</p>
        <p>Email: support@schoolsite.ng</p>
      </section>
    </div>
  );
};

export default AdmittedDashboard;