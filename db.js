const mongoose = require('mongoose');
const Course = require('./models/Course');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  const count = await Course.countDocuments();
  if (count === 0) {
    await Course.insertMany([
      {
        title: 'Introduction to Computer Science',
        description: 'Covers fundamentals of programming and problem solving.',
        professor: 'Dr. Reed',
      },
      {
        title: 'Advanced Algorithms',
        description: 'Deep dive into sorting, graph theory, and complexity.',
        professor: 'Dr. Stone',
      },
      {
        title: 'Web Development Bootcamp',
        description: 'Build full-stack apps with Node.js and React.',
        professor: 'Dr. Blake',
      },
    ]);
    console.log('Courses seeded successfully');
    console.log('Register a student -> POST /auth/register with role: "student"');
    console.log('Register a professor -> POST /auth/register with role: "professor"');
  }
};

module.exports = connectDB;
