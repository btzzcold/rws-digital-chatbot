const db = require('../db/db');
const { knowledgeBase } = require('./chat-service');

// Sentiment analysis using keyword matching
// TODO: Consider using a more sophisticated NLP library for better accuracy
function analyzeSentiment(message) {
  const message_lower = message.toLowerCase();

  const positiveKeywords = ['great', 'amazing', 'excellent', 'love', 'awesome', 'fantastic', 'wonderful', 'perfect', 'happy', 'enjoyed'];
  const negativeKeywords = ['bad', 'terrible', 'awful', 'hate', 'poor', 'horrible', 'disgusting', 'frustrated', 'angry', 'disappointed', 'long queue', 'queue', 'slow', 'crowded', 'dirty', 'rude', 'expensive'];

  const hasPositive = positiveKeywords.some((kw) => message_lower.includes(kw));
  const hasNegative = negativeKeywords.some((kw) => message_lower.includes(kw));

  if (hasPositive && !hasNegative) return 'positive';
  if (hasNegative && !hasPositive) return 'negative';
  if (hasPositive && hasNegative) return 'mixed';
  return 'neutral';
}

// Extract topic based on keywords
function extractTopic(message) {
  const message_lower = message.toLowerCase();

  const topics = {
    queue: ['queue', 'wait', 'waiting', 'line', 'long'],
    cleanliness: ['clean', 'dirty', 'trash', 'messy', 'hygiene'],
    staff: ['staff', 'employee', 'service', 'rude', 'helpful'],
    facilities: ['facility', 'restroom', 'toilet', 'parking', 'elevator'],
    food_quality: ['food', 'burger', 'taste', 'meal', 'dining', 'restaurant'],
    pricing: ['price', 'expensive', 'cost', 'money', 'charge'],
    experience: ['experience', 'attraction', 'ride', 'fun', 'enjoy'],
    attractions: ['attraction', 'theme park', 'aquarium', 'adventure', 'slide'],
  };

  for (const [topic, keywords] of Object.entries(topics)) {
    if (keywords.some((kw) => message_lower.includes(kw))) {
      return topic;
    }
  }

  return 'other';
}

// Try to identify location mentioned
function extractLocation(message) {
  const message_lower = message.toLowerCase();

  // Match against known attraction names
  const attractions = knowledgeBase.attractions;
  for (const attraction of attractions) {
    if (message_lower.includes(attraction.name.toLowerCase())) {
      return attraction.name;
    }
    if (message_lower.includes(attraction.location.toLowerCase())) {
      return attraction.location;
    }
  }

  return 'general';
}

async function storeFeedback(message, sessionId) {
  try {
    const sentiment = analyzeSentiment(message);
    const topic = extractTopic(message);
    const location = extractLocation(message);

    const sql = `
      INSERT INTO feedback_logs (message, sentiment, topic, location, user_session_id)
      VALUES (?, ?, ?, ?, ?)
    `;

    const result = await db.query(sql, [message, sentiment, topic, location, sessionId]);

    return {
      success: true,
      sentiment,
      topic,
      location,
      feedbackId: result.insertId,
    };
  } catch (error) {
    console.error('Error storing feedback:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

async function getAnalytics(timeRange = 'last_hour') {
  try {
    // Determine time filter
    let timeFilter = 'HOUR';
    if (timeRange === 'last_day') timeFilter = 'DAY';
    if (timeRange === 'last_week') timeFilter = 'WEEK';

    // Get sentiment breakdown
    const sentimentSql = `
      SELECT sentiment, COUNT(*) as count
      FROM feedback_logs
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 ${timeFilter})
      GROUP BY sentiment
    `;
    const sentimentData = await db.query(sentimentSql, []);

    // Get top issues
    const topicsSql = `
      SELECT topic, COUNT(*) as count
      FROM feedback_logs
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 ${timeFilter})
      GROUP BY topic
      ORDER BY count DESC
      LIMIT 5
    `;
    const topicsData = await db.query(topicsSql, []);

    // Get issues by location
    const locationsSql = `
      SELECT location, COUNT(*) as count
      FROM feedback_logs
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 ${timeFilter})
      GROUP BY location
      ORDER BY count DESC
      LIMIT 5
    `;
    const locationsData = await db.query(locationsSql, []);

    // Get recent feedback
    const recentSql = `
      SELECT id, message, sentiment, topic, location, created_at
      FROM feedback_logs
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 ${timeFilter})
      ORDER BY created_at DESC
      LIMIT 10
    `;
    const recentData = await db.query(recentSql, []);

    // Get total count
    const totalSql = `
      SELECT COUNT(*) as total
      FROM feedback_logs
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 ${timeFilter})
    `;
    const totalData = await db.query(totalSql, []);

    return {
      success: true,
      total_messages: totalData[0]?.total || 0,
      sentiment_breakdown: sentimentData.reduce((acc, row) => {
        acc[row.sentiment] = row.count;
        return acc;
      }, {}),
      top_issues: topicsData.map((row) => ({ topic: row.topic, count: row.count })),
      issues_by_location: locationsData.map((row) => ({ location: row.location, count: row.count })),
      recent_feedback: recentData,
    };
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

module.exports = {
  analyzeSentiment,
  extractTopic,
  extractLocation,
  storeFeedback,
  getAnalytics,
};
