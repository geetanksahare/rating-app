const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
const { validate, authenticate } = require('../middleware');
const {
  signupSchema,
  loginSchema,
  passwordSchema,
} = require('../validators/schemas');

// Creates a login token valid for 1 day
const sign = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

// Removes the password before sending a user to the client
const safe = ({ password, ...rest }) => rest;

// POST /auth/signup  (always creates a normal USER)
router.post('/signup', validate(signupSchema), async (req, res, next) => {
  try {
    const { name, email, address, password } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        address,
        password: await bcrypt.hash(password, 10),
        role: 'USER',
      },
    });

    res.status(201).json({ token: sign(user), user: safe(user) });
  } catch (e) {
    next(e);
  }
});

// POST /auth/login
router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email: req.body.email },
    });

    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({ token: sign(user), user: safe(user) });
  } catch (e) {
    next(e);
  }
});

// PUT /auth/password  (must be logged in)
router.put('/password', authenticate, validate(passwordSchema), async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });

    const ok = await bcrypt.compare(req.body.oldPassword, user.password);
    if (!ok) {
      return res.status(400).json({ message: 'Old password is incorrect' });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { password: await bcrypt.hash(req.body.newPassword, 10) },
    });

    res.json({ message: 'Password updated' });
  } catch (e) {
    next(e);
  }
});

module.exports = router;