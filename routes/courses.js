const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const authMiddleware = require('../middleware/authMiddleware');
const requireProfessor = require('../middleware/requireProfessor');

// GET /courses/public
// No protection — anyone can browse available courses
router.get('/public', async (req, res) => {
  const courses = await Course.find();
  res.json({ courses });
});

// GET /courses/enrolled
// TODO 7: Add authMiddleware as a second argument before the handler
// Only logged-in users (students and professors) should reach this
router.get('/enrolled', authMiddleware, async (req, res) => {
  const courses = await Course.find();
  res.json({
    message: 'Welcome back. Here are your enrolled courses.',
    courses,
  });
});

// POST /courses
// TODO 8: Add authMiddleware AND requireProfessor before the handler
// Only professors can create new courses
router.post('/', authMiddleware, requireProfessor, async (req, res) => {
  const { title, description, professor } = req.body;
  const course = await Course.create({ title, description, professor });
  res.status(201).json({ message: 'Course created successfully', course });
});

module.exports = router;
