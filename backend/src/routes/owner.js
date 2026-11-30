const router = require('express').Router();
const prisma = require('../config/db');
const { authenticate, authorize } = require('../middleware');
const { avg } = require('../utils/helpers');

router.use(authenticate, authorize('OWNER'));

// GET /owner/dashboard
router.get('/dashboard', async (req, res, next) => {
  try {
    const store = await prisma.store.findUnique({
      where: { ownerId: req.user.id },
      select: {
        id: true, name: true, address: true,
        ratings: {
          select: {
            rating: true,
            updatedAt: true,
            user: { select: { id: true, name: true, email: true } },
          },
          orderBy: { updatedAt: 'desc' },
        },
      },
    });

    if (!store) {
      return res.status(404).json({ message: 'No store is linked to your account' });
    }

    res.json({
      store: { id: store.id, name: store.name, address: store.address },
      averageRating: avg(store.ratings),
      totalRatings: store.ratings.length,
      raters: store.ratings.map((r) => ({
        id: r.user.id,
        name: r.user.name,
        email: r.user.email,
        rating: r.rating,
        date: r.updatedAt,
      })),
    });
  } catch (e) { next(e); }
});

module.exports = router;