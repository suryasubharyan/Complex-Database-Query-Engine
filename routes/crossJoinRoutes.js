const express = require('express');
const router = express.Router();
const {
  getUserProductRecommendations,
  getUserRecommendationsById
} = require('../queries/crossJoin');
const { exportToCSV } = require('../utils/exportCSV');

console.log('⚡ CrossJoinRoutes loaded');

// Export all users × products recommendations as CSV
router.get('/recommendations/csv', async (req, res) => {
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;

  try {
    const result = await getUserProductRecommendations(limit, offset);

    // Flatten for CSV
    const rows = result.data.map(item => ({
      user_id: item.user_id,
      user_name: item.user_name,
      product_id: item.product.id,
      product_name: item.product.name,
      product_price: item.product.price
    }));

    const filePath = exportToCSV("all_recommendations.csv", rows);
    res.download(filePath, "all_recommendations.csv");
  } catch (err) {
    console.error('Error exporting CSV:', err);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
});

// Export recommendations for a specific user as CSV
router.get('/recommendations/:userId/csv', async (req, res) => {
  const { userId } = req.params;
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;

  try {
    const result = await getUserRecommendationsById(userId, limit, offset);

    const rows = result.data.map(item => ({
      user_id: item.user_id,
      user_name: item.user_name,
      product_id: item.product.id,
      product_name: item.product.name,
      product_price: item.product.price
    }));

    const filePath = exportToCSV(`user_${userId}_recommendations.csv`, rows);
    res.download(filePath, `user_${userId}_recommendations.csv`);
  } catch (err) {
    console.error('Error exporting user CSV:', err);
    res.status(500).json({ error: 'Failed to export user CSV' });
  }
});

// Route: all users recommendations (JSON)
router.get('/recommendations', async (req, res) => {
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;

  try {
    const data = await getUserProductRecommendations(limit, offset);
    res.json(data);
  } catch (err) {
    console.error('Error in /recommendations route:', err);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

// Route: recommendations for a specific user (JSON)
router.get('/recommendations/:userId', async (req, res) => {
  const { userId } = req.params;
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;

  try {
    const data = await getUserRecommendationsById(userId, limit, offset);
    res.json(data);
  } catch (err) {
    console.error('Error in /recommendations/:userId route:', err);
    res.status(500).json({ error: 'Failed to fetch user recommendations' });
  }
});

// -----------------------------
// CSV EXPORT ROUTES
// -----------------------------






module.exports = router;
