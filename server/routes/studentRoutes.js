const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Application = require('../models/Application'); // ✅ Added
const multer = require('multer');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// 📁 File upload setup
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// 📝 Register Student
router.post('/register', upload.single('passport'), async (req, res) => {
  try {
    const studentData = {
      ...req.body,
      passport: req.file ? req.file.filename : null,
      status: 'Pending',
      role: 'student' // ✅ Ensure role is set
    };

    const student = new Student(studentData);
    await student.save();

    // 📋 Create linked application
    const application = new Application({
      student: student._id,
      status: 'Pending'
    });
    await application.save();

    console.log('✅ New student registered:', student.email);
    res.status(201).json({ message: 'Registration successful', student });
  } catch (err) {
    console.error('❌ Registration error:', err.message);
    res.status(400).json({ error: err.message });
  }
});

// 📊 Get Student Dashboard
router.get('/dashboard', authMiddleware, roleMiddleware('student'), async (req, res) => {
  try {
    const student = await Student.findById(req.user.id); // ✅ Use token ID
    if (!student) return res.status(404).json({ error: 'Student not found' });

    console.log('📦 Dashboard loaded for:', student.email);
    res.json(student);
  } catch (err) {
    console.error('❌ Dashboard error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// 📄 Get Student Application
router.get('/application', authMiddleware, roleMiddleware('student'), async (req, res) => {
  try {
    const application = await Application.findOne({ student: req.user.id });
    if (!application) return res.status(404).json({ error: 'Application not found' });
    res.json(application);
  } catch (err) {
    console.error('❌ Application fetch error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;