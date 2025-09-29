const express = require('express');
const router = express.Router();
const { placeOrder } = require('../queries/transactionsQueries');

router.post('/place-order', async (req, res) => {
  const { userId, productId, quantity } = req.body;

  if (!userId || !productId || !quantity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const result = await placeOrder(userId, productId, quantity);

    if (result.success) {
      // Correct: status code is integer, response is JSON
      return res.status(200).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (err) {
    console.error('Transaction error:', err.message);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

module.exports = router;
