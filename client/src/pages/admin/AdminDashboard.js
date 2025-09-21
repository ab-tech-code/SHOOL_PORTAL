import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import './AdminDashboard.css';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await API.get('/admin/applications');
        console.log('✅ Fetched applications:', res.data);
        setApplications(res.data);
      } catch (err) {
        console.error('❌ Error fetching applications:', err.response?.data || err.message);
        setError('Failed to load applications');
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (loading) return <p>Loading applications...</p>;
  if (!applications.length) return <p>No applications found.</p>;

  return (
    <div className="admin-dashboard">
      <h2>📋 Admin Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Student ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.student?.fullName || '—'}</td>
              <td>{app.student?.email || '—'}</td>
              <td>{app.status}</td>
              <td>{app.studentID || '—'}</td>
              <td>
                <button onClick={() => navigate(`/admin/application/${app._id}`)}>View</button>
                <button onClick={() => navigate(`/admin/export?id=${app._id}`)}>Export</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;