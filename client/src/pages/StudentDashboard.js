import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          navigate('/student/login');
          return;
        }

        const res = await API.get('/students/dashboard');
        setStudent(res.data);
      } catch (err) {
        console.error('Dashboard error:', err.response?.data || err.message);
        setError(err.response?.data?.error || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, [navigate]);

  useEffect(() => {
    if (student) {
      if (student.status === 'Admitted') {
        navigate('/student/admitted-dashboard');
      } else if (student.status === 'Rejected') {
        navigate('/student/rejected-dashboard');
      }
    }
  }, [student, navigate]);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error">{error}</p>;

  // Render pending view if status is not Admitted or Rejected
  if (student && student.status === 'Pending') {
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
  }

  // Fallback for any other status or while redirecting
  return <p>Loading...</p>;
};

export default StudentDashboard;