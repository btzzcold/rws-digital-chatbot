const express = require('express');
const router = express.Router();
const { chat } = require('../services/chat-service');
const { storeFeedback } = require('../services/feedback');

router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get response from chat service
    const result = await chat(message, history);

    if (!result.success) {
      return res.status(500).json({ error: 'Failed to get response from AI' });
    }

    // Store feedback asynchronously (don't wait for it)
    if (sessionId) {
      storeFeedback(message, sessionId).catch((err) => console.error('Feedback storage error:', err));
    }

    // Simulate avatar thinking time for better UX
    res.json({
      response: result.response,
      success: true,
      avatar_state: 'speaking',
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
