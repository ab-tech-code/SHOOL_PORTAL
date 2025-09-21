import React, { useEffect, useState } from 'react';
import API from '../services/api';
import './StudentDashboard.css';

const AdmittedDashboard = () => {
  const [student, setStudent] = useState(null);
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch both student and application data
        const studentRes = await API.get('/students/dashboard');
        setStudent(studentRes.data);

        const appRes = await API.get(`/students/application`);
        setApplication(appRes.data);
      } catch (err) {
        setError('Failed to load dashboard data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!student || !application) return <p>No data found.</p>;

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
        {application.admissionLetter ? (
          <div className="admission-letter">
            <p>{application.admissionLetter}</p>
          </div>
        ) : (
          <p>No admission letter available.</p>
        )}
      </section>

      <section>
        <h3>🆔 Student Details</h3>
        <p><strong>Student ID:</strong> {student.studentID || 'Not Assigned'}</p>
        <p><strong>Department:</strong> {student.preferredCourse}</p>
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
        <h3>📞 Support</h3>
        <p>Contact: +234-800-123-4567</p>
        <p>Email: support@schoolsite.ng</p>
      </section>
    </div>
  );
};

export default AdmittedDashboard;
