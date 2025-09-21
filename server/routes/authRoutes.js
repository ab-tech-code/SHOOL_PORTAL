const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Admin = require('../models/Admin');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// 🔐 Protect admin-only route
router.get('/admin-only', authMiddleware, roleMiddleware('admin'), (req, res) => {
  res.send('Welcome, Admin!');
});

// 📊 Protect student dashboard route
router.get('/dashboard', authMiddleware, roleMiddleware('student'), async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });

    console.log('📦 Auth dashboard loaded for:', student.email);
    res.json(student);
  } catch (err) {
    console.error('❌ Auth dashboard error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// 🔐 Generate JWT
const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

// 👨‍🎓 Student Login
router.post('/student', async (req, res) => {
  const { email, password } = req.body;
  const student = await Student.findOne({ email });
  if (!student || !(await student.matchPassword(password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({
    token: generateToken(student),
    role: student.role,
    student
  });
});

// 👩‍💼 Admin Login
router.post('/admin', async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || !(await admin.matchPassword(password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({
    token: generateToken(admin),
    role: admin.role,
    admin
  });
});

module.exports = router;