const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../services/feedback');

router.get('/analytics', async (req, res) => {
  try {
    const { time_range = 'last_hour' } = req.query;

    const analytics = await getAnalytics(time_range);

    if (!analytics.success) {
      return res.status(500).json({ error: analytics.error });
    }

    res.json(analytics);
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
