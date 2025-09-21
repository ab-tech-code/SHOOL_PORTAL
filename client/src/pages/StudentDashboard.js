import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import AdmittedDashboard from './AdmittedDashboard ';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('userRole');

    if (!token || role !== 'student') {
      navigate('/student/login');
      return;
    }

    const fetchStudentData = async () => {
      try {
        const res = await API.get('/students/dashboard');
        setStudent(res.data);
      } catch (err) {
        console.error('Dashboard error:', err.response?.data || err.message);
        setError(err.response?.data?.error || 'Failed to load dashboard');
      }
    };

    fetchStudentData();
  }, [navigate]);

  if (error) return <p className="error">{error}</p>;
  if (!student) return <p>Loading dashboard...</p>;

  if (student.status === 'Admitted') {
    return <AdmittedDashboard student={student} />; // ✅ redirect to admitted view
  }

  return (
    <div className="dashboard-container">
      <h2>Welcome, {student.fullName}</h2>

      <div className="status-box">
        <strong>Admission Status:</strong> {student.status || 'Pending'}
      </div>

      <div className="pending-box">
        ⏳ Your admission is still in progress. Please check back later.
      </div>

      <section>
        <h3>💡 Stay Motivated</h3>
        <p>We're reviewing your application. Keep your documents ready and stay hopeful!</p>
      </section>
    </div>
  );
};

export default StudentDashboard;