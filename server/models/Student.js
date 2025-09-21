const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  fullName: String,
  dob: Date,
  gender: String,
  nationality: String,
  stateOfOrigin: String,
  religion: String,
  passport: String, // file path or URL
  email: { type: String, unique: true },
  phone: String,
  address: String,
  parentName: String,
  parentPhone: String,
  parentEmail: String,
  parentOccupation: String,
  previousSchool: String,
  qualification: String,
  admissionLevel: String,
  preferredCourse: String,
  examScores: String,
  medicalInfo: String,
  emergencyContact: String,
  password: String,
  status: { type: String, default: 'Pending' }, // Admission status
  studentID: String,
  role: { type: String, default: 'student' }
});

// Hash password before saving
studentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password for login
studentSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Student', studentSchema);