const { z } = require('zod');

const name = z
  .string()
  .min(20, 'Name must be at least 20 characters')
  .max(60, 'Name must be at most 60 characters');

const email = z.string().email('Invalid email');

const address = z
  .string()
  .max(400, 'Address must be at most 400 characters');

const password = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(16, 'Password must be at most 16 characters')
  .regex(/[A-Z]/, 'Password needs one uppercase letter')
  .regex(/[^A-Za-z0-9]/, 'Password needs one special character');

exports.signupSchema = z.object({ name, email, address, password });

exports.loginSchema = z.object({ email, password: z.string().min(1, 'Password is required') });

exports.passwordSchema = z.object({
  oldPassword: z.string().min(1, 'Old password is required'),
  newPassword: password,
});

exports.adminUserSchema = z.object({
  name,
  email,
  address,
  password,
  role: z.enum(['ADMIN', 'USER', 'OWNER']),
});

exports.storeSchema = z.object({
  name,
  email,
  address,
  ownerId: z.number().int().optional(),
});

exports.ratingSchema = z.object({
  rating: z.number().int().min(1).max(5),
});