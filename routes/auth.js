const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /auth/register
// New users send name, email, password, and an optional role ('student' or 'professor')
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Email duplicate check is already done for you
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // TODO 1: Use bcrypt.hash() to hash the password with 10 salt rounds
    // Create a new user in the database using the hashed password (not the plain one)
    // Return 201 with message: 'Account created successfully'
    const hashedPasword = await bcrypt.hash(password, 10);

    const user = new User({
      name, 
      email, 
      pasword: hashedPasword,
      role
    });

    await user.save();

    res.status(201).json({
      message: "Account created successfully"
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // User lookup is already done for you
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    // TODO 2: Use bcrypt.compare() to check if the password matches user.password
    // If it does not match, return 401 with message: 'Wrong password'
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'wrong password' });
    }

    // TODO 3: Use jwt.sign() to create a token with { id: user._id, role: user.role }
    // Sign it with process.env.JWT_SECRET and set expiresIn to '1h'
    // Return the token: res.json({ token })
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
