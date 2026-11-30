const jwt = require('jsonwebtoken');

// Checks req.body against a zod schema
exports.validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
      errors: result.error.issues,
    });
  }
  req.body = result.data;
  next();
};

// Checks the login token
exports.authenticate = (req, res, next) => {
  const token = (req.headers.authorization || '').split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Allows only certain roles, e.g. authorize('ADMIN')
exports.authorize = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ message: 'Forbidden' });

// Catches any unexpected error
exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
};