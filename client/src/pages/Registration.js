import React, { useState } from 'react';
import axios from 'axios';
import './Registration.css';


const Registration = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    gender: '',
    nationality: '',
    stateOfOrigin: '',
    religion: '',
    passport: null,
    email: '',
    phone: '',
    address: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    parentOccupation: '',
    previousSchool: '',
    qualification: '',
    admissionLevel: '',
    preferredCourse: '',
    examScores: '',
    medicalInfo: '',
    emergencyContact: '',
    password: '',
  });

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const courses = [
    'Computer Science',
    'Mass Communication',
    'Mechanical Engineering',
    'Business Administration',
    'Law',
    'Medicine',
    'Agricultural Science',
    'Economics',
    'Political Science',
    'Architecture'
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 5));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = new FormData();
      for (const key in formData) {
        data.append(key, formData[key]);
      }

      const res = await axios.post('http://localhost:5000/api/students/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert('✅ Registration successful!');
      console.log('Submitted:', res.data);
    } catch (err) {
      console.error('❌ Registration failed:', err.response?.data || err.message);
      alert('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="registration-container">
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit}>

        <div className="progress-bar">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(step / 5) * 100}%` }}></div>
          </div>
          <p>Step {step} of 5</p>
        </div>

        {step === 1 && (
          <fieldset>
            <legend>Personal Information</legend>
            <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required />
            <input type="date" name="dob" onChange={handleChange} required />
            <select name="gender" onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <input type="text" name="nationality" placeholder="Nationality" onChange={handleChange} required />
            <input type="text" name="stateOfOrigin" placeholder="State/LGA of Origin" onChange={handleChange} required />
            <input type="text" name="religion" placeholder="Religion (optional)" onChange={handleChange} />
            <label>Passport Photograph:</label>
            <input type="file" name="passport" accept="image/*" onChange={handleChange} required />
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend>Contact Information</legend>
            <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
            <input type="text" name="phone" placeholder="Phone Number(s)" onChange={handleChange} required />
            <input type="text" name="address" placeholder="Home Address" onChange={handleChange} required />
            <input type="text" name="parentName" placeholder="Parent/Guardian Name(s)" onChange={handleChange} required />
            <input type="text" name="parentPhone" placeholder="Parent Phone Number" onChange={handleChange} required />
            <input type="email" name="parentEmail" placeholder="Parent Email" onChange={handleChange} required />
            <input type="text" name="parentOccupation" placeholder="Parent Occupation" onChange={handleChange} required />
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend>Academic Information</legend>
            <input type="text" name="previousSchool" placeholder="Previous School Attended" onChange={handleChange} required />
            <input type="text" name="qualification" placeholder="Previous Qualification" onChange={handleChange} required />
            <input type="text" name="admissionLevel" placeholder="Admission Level/Class" onChange={handleChange} required />
            <select name="preferredCourse" onChange={handleChange} required>
              <option value="">Select Preferred Course</option>
              {courses.map(course => (
                <option key={course}>{course}</option>
              ))}
            </select>
            <input type="text" name="examScores" placeholder="Exam Scores/Grades" onChange={handleChange} />
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend>Other Information</legend>
            <textarea name="medicalInfo" placeholder="Medical Info (optional)" onChange={handleChange}></textarea>
            <input type="text" name="emergencyContact" placeholder="Emergency Contact Person" onChange={handleChange} required />
          </fieldset>
        )}

        {step === 5 && (
          <fieldset>
            <legend>Account Setup</legend>
            <input type="password" name="password" placeholder="Create Password" onChange={handleChange} required />
          </fieldset>
        )}

        <div className="form-navigation">
          {step > 1 && (
            <button type="button" className="nav-button back" onClick={handleBack}>
              ⬅ Back
            </button>
          )}
          {step < 5 && (
            <button type="button" className="nav-button next" onClick={handleNext}>
              Next ➡
            </button>
          )}
          {step === 5 && (
            <button type="submit" className="nav-button submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Registration'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default Registration;