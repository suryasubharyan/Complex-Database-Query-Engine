const express = require('express');
const router = express.Router();
const { getHighValueUsersWithTopProduct } = require('../queries/highValueUsers');

router.get('/high-value-users-top-product', async (req, res) => {
  const minSpent = parseFloat(req.query.minSpent) || 1000;
  const limit = parseInt(req.query.limit, 10) || 50;

  try {
    const data = await getHighValueUsersWithTopProduct(minSpent, limit);
    res.json({
      total: data.length,
      limit,
      minSpent,
      data
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch high-value users' });
  }
});

module.exports = router;
