const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Student = require('../models/Student');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');



// 🔐 Admin-only test route
router.get(
  '/admin-only',
  authMiddleware,
  roleMiddleware('admin'),
  (req, res) => {
    res.send('Welcome, Admin!');
  }
);

// 📋 View all applications
router.get(
  '/applications',
  authMiddleware,
  roleMiddleware('admin'),
  async (req, res) => {
    try {
      const apps = await Application.find().populate('student reviewedBy');
      console.log('✅ Admin fetched applications:', apps.length);
      res.json(apps);
    } catch (err) {
      console.error('❌ Error fetching applications:', err.message);
      res.status(500).json({ error: 'Failed to fetch applications' });
    }
  }
);

// 🔍 View single application
router.get(
  '/application/:id',
  authMiddleware,
  roleMiddleware('admin'),
  async (req, res) => {
    try {
      const app = await Application.findById(req.params.id).populate('student reviewedBy');
      if (!app) return res.status(404).json({ error: 'Application not found' });
      res.json(app);
    } catch (err) {
      console.error('❌ Error fetching application:', err.message);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

// ✏️ Update full application
router.put(
  '/application/:id',
  authMiddleware,
  roleMiddleware('admin'),
  async (req, res) => {
    try {
      const { status, studentID, notes: admissionLetter } = req.body;

      // Prepare application update data
      const updateData = {
        status,
        studentID,
        reviewedBy: req.user._id,
        updatedAt: Date.now(),
      };

      // If admitted, save the notes as an admission letter
      if (status === 'Admitted') {
        updateData.admissionLetter = admissionLetter;
      } else {
        // If status is not 'Admitted', you might want to clear the letter
        updateData.admissionLetter = ''; // Or handle as needed
      }

      // Find the application and update it
      const updatedApp = await Application.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      ).populate('student reviewedBy');

      if (!updatedApp) {
        return res.status(404).json({ error: 'Application not found' });
      }

      // Sync the status with the corresponding Student model
      if (updatedApp.student) {
        await Student.findByIdAndUpdate(updatedApp.student._id, {
          status: updatedApp.status,
          studentID: updatedApp.studentID, // Also sync studentID
        });
        console.log(`✅ Synced status for student: ${updatedApp.student.email}`);
      }

      console.log('✅ Application updated:', updatedApp._id);
      res.json(updatedApp);
    } catch (err) {
      console.error('❌ Error updating application:', err.message);
      res.status(500).json({ error: 'Failed to update application' });
    }
  }
);

// 🆔 Assign student ID and sync with Student model
router.put(
  '/application/:id/assign-id',
  authMiddleware,
  roleMiddleware('admin'),
  async (req, res) => {
    try {
      const app = await Application.findByIdAndUpdate(
        req.params.id,
        { studentID: req.body.studentID },
        { new: true }
      );

      if (!app) return res.status(404).json({ error: 'Application not found' });

      await Student.findByIdAndUpdate(app.student, { studentID: req.body.studentID });
      console.log('✅ Student ID assigned:', req.body.studentID);
      res.json(app);
    } catch (err) {
      console.error('❌ Error assigning student ID:', err.message);
      res.status(500).json({ error: 'Failed to assign student ID' });
    }
  }
);

module.exports = router;