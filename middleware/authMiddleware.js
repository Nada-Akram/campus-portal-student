const jwt = require('jsonwebtoken');

// authMiddleware runs before any protected route
// It checks that the request carries a valid signed token
const authMiddleware = (req, res, next) => {

  // TODO 4: Read req.headers.authorization into a variable called header
  // If it does not exist, return 401 with message: 'Access denied. No token provided.'
  // Split header on a space ' ' and grab index [1] to get just the token
  // Save the token in a variable called token
  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({
      message: "Access denied. No token provided."
    });
  }

  const token = header.split(" ")[1];

  try {

    // TODO 5: Call jwt.verify() with the token and process.env.JWT_SECRET
    // Save the result in a variable called decoded
    // Attach decoded to req.user then call next()
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (err) {
    return res.status(401).json({ 
      message: "Invalid or expired token"
    });
  }
};

module.exports = authMiddleware;
