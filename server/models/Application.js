const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  status: { type: String, default: 'Pending' }, // Pending, Under Review, Admitted, Rejected
  verified: { type: Boolean, default: false },
  studentID: String,
  admissionLetter: String, // file path or URL
  notes: String,
  assignedClass: String,
  assignedCourse: String,
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);