import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ApplicationsList = () => {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState({ course: '', status: '', gender: '' });

  useEffect(() => {
    axios.get('/api/applications').then(res => setApplications(res.data));
  }, []);

  const filteredApps = applications.filter(app =>
    (!filter.course || app.preferredCourse === filter.course) &&
    (!filter.status || app.status === filter.status) &&
    (!filter.gender || app.gender === filter.gender)
  );

  return (
    <div>
      <h3>Applications</h3>
      <div>
        <select onChange={e => setFilter({ ...filter, course: e.target.value })}>
          <option value="">Filter by Course</option>
          <option>Computer Science</option>
          <option>Law</option>
          {/* Add more */}
        </select>
        <select onChange={e => setFilter({ ...filter, status: e.target.value })}>
          <option value="">Filter by Status</option>
          <option>Pending</option>
          <option>Under Review</option>
          <option>Admitted</option>
          <option>Rejected</option>
        </select>
        <select onChange={e => setFilter({ ...filter, gender: e.target.value })}>
          <option value="">Filter by Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
      </div>
      <ul>
        {filteredApps.map(app => (
          <li key={app._id}>
            <strong>{app.fullName}</strong> - {app.preferredCourse} - {app.status}
            <Link to={`/admin/application/${app._id}`}>Manage</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApplicationsList;