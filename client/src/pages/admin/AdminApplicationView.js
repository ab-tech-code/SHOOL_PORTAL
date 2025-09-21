import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../services/api';

const AdminApplicationView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [studentID, setStudentID] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const res = await API.get(`/admin/application/${id}`);
        setApplication(res.data);
        setStatus(res.data.status);
        setStudentID(res.data.studentID || '');
        setNotes(res.data.notes || '');
      } catch (err) {
        setError('Failed to load application');
      }
    };

    fetchApplication();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await API.put(`/admin/application/${id}`, {
        status,
        studentID,
        notes
      });
      setApplication(res.data);
      alert('✅ Application updated successfully');
    } catch (err) {
      alert('❌ Failed to update application');
    } finally {
      setSaving(false);
    }
  };

  if (error) return <p>{error}</p>;
  if (!application) return <p>Loading application...</p>;

  const { student, documents, course } = application;

  return (
    <div className="admin-app-view">
      <h2>📄 Application Details</h2>
      <p><strong>Name:</strong> {student?.fullName}</p>
      <p><strong>Email:</strong> {student?.email}</p>
      <p><strong>Course:</strong> {course}</p>

      <h3>🛠️ Update Application</h3>
      <label>Status:</label>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Pending">Pending</option>
        <option value="Admitted">Admitted</option>
        <option value="Rejected">Rejected</option>
      </select>

      <label>Student ID:</label>
      <input type="text" value={studentID} onChange={(e) => setStudentID(e.target.value)} />

      <label>Admission Letter (for admitted students):</label>
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />

      <button onClick={handleSave} disabled={saving}>
        {saving ? 'Saving...' : '💾 Save Changes'}
      </button>

      <h3>📎 Documents</h3>
      {documents?.map((doc, i) => (
        <div key={i}>
          <a href={`http://localhost:5000/uploads/${doc}`} target="_blank" rel="noopener noreferrer">
            {doc}
          </a>
        </div>
      ))}

      <button onClick={() => navigate('/admin')}>⬅ Back to Dashboard</button>
    </div>
  );
};

export default AdminApplicationView;