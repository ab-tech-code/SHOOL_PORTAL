import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ApplicationDetail = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);

  useEffect(() => {
    axios.get(`/api/applications/${id}`).then(res => setApp(res.data));
  }, [id]);

  const updateStatus = (status) => {
    axios.put(`/api/applications/${id}/status`, { status }).then(res => setApp(res.data));
  };

  const assignID = () => {
    const studentID = 'SCH' + Math.floor(Math.random() * 100000);
    axios.put(`/api/applications/${id}/assign-id`, { studentID }).then(res => setApp(res.data));
  };

  return app ? (
    <div>
      <h3>{app.fullName}</h3>
      <p>Email: {app.email}</p>
      <p>Course: {app.preferredCourse}</p>
      <p>Status: {app.status}</p>
      <button onClick={() => updateStatus('Under Review')}>Mark as Under Review</button>
      <button onClick={() => updateStatus('Admitted')}>Approve</button>
      <button onClick={() => updateStatus('Rejected')}>Reject</button>
      <button onClick={assignID}>Assign Student ID</button>
      <p>Student ID: {app.studentID || 'Not assigned'}</p>
    </div>
  ) : <p>Loading...</p>;
};

export default ApplicationDetail;