const router = require('express').Router();
const prisma = require('../config/db');
const { validate, authenticate, authorize } = require('../middleware');
const { ratingSchema } = require('../validators/schemas');
const { avg, sortList } = require('../utils/helpers');

// Only normal users use these routes
router.use(authenticate, authorize('USER'));

// GET /stores?search=&sortBy=&order=
router.get('/', async (req, res, next) => {
  try {
    const { search, sortBy, order } = req.query;
    const where = search
      ? {
          OR: [
            { name: { contains: String(search), mode: 'insensitive' } },
            { address: { contains: String(search), mode: 'insensitive' } },
          ],
        }
      : {};

    const stores = await prisma.store.findMany({
      where,
      select: {
        id: true, name: true, address: true,
        ratings: { select: { rating: true, userId: true } },
      },
    });

    const list = stores.map(({ ratings, ...s }) => ({
      ...s,
      overallRating: avg(ratings),
      myRating: ratings.find((r) => r.userId === req.user.id)?.rating ?? null,
    }));

    res.json(sortList(list, ['name', 'address', 'overallRating'], sortBy, order, 'name'));
  } catch (e) { next(e); }
});

// POST /stores/:id/rating  -> submit OR modify (same endpoint)
router.post('/:id/rating', validate(ratingSchema), async (req, res, next) => {
  try {
    const storeId = Number(req.params.id);
    if (!Number.isInteger(storeId)) return res.status(400).json({ message: 'Invalid store id' });

    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const rating = await prisma.rating.upsert({
      where: { userId_storeId: { userId: req.user.id, storeId } },
      update: { rating: req.body.rating },
      create: { userId: req.user.id, storeId, rating: req.body.rating },
    });
    res.json(rating);
  } catch (e) { next(e); }
});

module.exports = router;