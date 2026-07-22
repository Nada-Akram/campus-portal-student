// requireProfessor runs after authMiddleware
// At this point req.user already exists with the decoded token data
const requireProfessor = (req, res, next) => {

  // TODO 6: Check if req.user.role equals 'professor'
  // If not, return 403 with message: 'Professor access only'
  // If it matches, call next()
  if (req.user.role !== "professor") {
    return res.status(403).json({
      messsage: "Professor access only"
    });
  }

  next();
};

module.exports = requireProfessor;
