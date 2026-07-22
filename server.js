require('dotenv').config();
const express = require('express');
const connectDB = require('./db');

const app = express();
app.use(express.json());

connectDB();

app.use('/auth', require('./routes/auth'));
app.use('/courses', require('./routes/courses'));

app.listen(3000, () => {
  console.log('Campus Portal running on port 3000');
});
