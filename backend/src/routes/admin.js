const router = require('express').Router();
const bcrypt = require('bcrypt');
const prisma = require('../config/db');
const { validate, authenticate, authorize } = require('../middleware');
const { adminUserSchema, storeSchema } = require('../validators/schemas');
const { avg, dir, sortList } = require('../utils/helpers');

// Every route in this file is admin-only
router.use(authenticate, authorize('ADMIN'));

// Fields we are allowed to send back (never the password)
const userSelect = {
  id: true, name: true, email: true, address: true, role: true, createdAt: true,
};

// GET /admin/stats  -> dashboard counts
router.get('/stats', async (req, res, next) => {
  try {
    const [users, stores, ratings] = await Promise.all([
      prisma.user.count(),
      prisma.store.count(),
      prisma.rating.count(),
    ]);
    res.json({ users, stores, ratings });
  } catch (e) { next(e); }
});

// POST /admin/users  -> add a user with any role
router.post('/users', validate(adminUserSchema), async (req, res, next) => {
  try {
    const { password, ...data } = req.body;
    if (await prisma.user.findUnique({ where: { email: data.email } })) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const user = await prisma.user.create({
      data: { ...data, password: await bcrypt.hash(password, 10) },
      select: userSelect,
    });
    res.status(201).json(user);
  } catch (e) { next(e); }
});

// GET /admin/users?name=&email=&address=&role=&sortBy=&order=
router.get('/users', async (req, res, next) => {
  try {
    const { name, email, address, role, sortBy, order } = req.query;
    const where = {};
    if (name) where.name = { contains: String(name), mode: 'insensitive' };
    if (email) where.email = { contains: String(email), mode: 'insensitive' };
    if (address) where.address = { contains: String(address), mode: 'insensitive' };
    if (['ADMIN', 'USER', 'OWNER'].includes(role)) where.role = role;

    const allowed = ['name', 'email', 'address', 'role'];
    const key = allowed.includes(sortBy) ? sortBy : 'name';

    const users = await prisma.user.findMany({
      where,
      select: userSelect,
      orderBy: { [key]: dir(order) },
    });
    res.json(users);
  } catch (e) { next(e); }
});

// GET /admin/users/:id  -> details (owners also get their store rating)
router.get('/users/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: 'Invalid id' });

    const user = await prisma.user.findUnique({
      where: { id },
      select: { ...userSelect, store: { select: { ratings: { select: { rating: true } } } } },
    });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { store, ...rest } = user;
    if (rest.role === 'OWNER') rest.rating = store ? avg(store.ratings) : null;
    res.json(rest);
  } catch (e) { next(e); }
});

// POST /admin/stores  -> add a store
router.post('/stores', validate(storeSchema), async (req, res, next) => {
  try {
    const { ownerId, ...data } = req.body;

    if (await prisma.store.findUnique({ where: { email: data.email } })) {
      return res.status(409).json({ message: 'A store with this email already exists' });
    }
    if (ownerId) {
      const owner = await prisma.user.findUnique({ where: { id: ownerId } });
      if (!owner || owner.role !== 'OWNER') {
        return res.status(400).json({ message: 'ownerId must be an existing store owner' });
      }
      if (await prisma.store.findUnique({ where: { ownerId } })) {
        return res.status(409).json({ message: 'This owner already has a store' });
      }
    }

    const store = await prisma.store.create({ data: { ...data, ownerId } });
    res.status(201).json(store);
  } catch (e) { next(e); }
});

// GET /admin/stores?name=&email=&address=&sortBy=&order=
router.get('/stores', async (req, res, next) => {
  try {
    const { name, email, address, sortBy, order } = req.query;
    const where = {};
    if (name) where.name = { contains: String(name), mode: 'insensitive' };
    if (email) where.email = { contains: String(email), mode: 'insensitive' };
    if (address) where.address = { contains: String(address), mode: 'insensitive' };

    const stores = await prisma.store.findMany({
      where,
      select: {
        id: true, name: true, email: true, address: true,
        ratings: { select: { rating: true } },
      },
    });

    const list = stores.map(({ ratings, ...s }) => ({ ...s, rating: avg(ratings) }));
    res.json(sortList(list, ['name', 'email', 'address', 'rating'], sortBy, order, 'name'));
  } catch (e) { next(e); }
});

module.exports = router;