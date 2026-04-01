# RWS Digital Chatbot

An interactive chatbot system for Resorts World Sentosa with an Iron Man themed avatar and real-time analytics dashboard. Built as part of a digital transformation project.

## What's Inside

This is a full-stack chatbot application with three main components:
- **Chatbot Interface** - React-based chat UI with an animated Iron Man avatar
- **Analytics Dashboard** - Real-time feedback visualization and sentiment analysis
- **Backend API** - Express server with LM Studio integration and MySQL storage

## Prerequisites

You'll need these installed:
- Node.js (version 18 or higher)
- MySQL Server
- LM Studio (for local AI model inference)

## Getting Started

### 1. Database Setup

First, create the MySQL database and tables:

```sql
CREATE DATABASE IF NOT EXISTS rws_chatbot;
USE rws_chatbot;

CREATE TABLE IF NOT EXISTS feedback_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  message TEXT NOT NULL,
  sentiment VARCHAR(20),
  topic VARCHAR(100),
  location VARCHAR(100),
  user_session_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sentiment (sentiment),
  INDEX idx_topic (topic),
  INDEX idx_location (location),
  INDEX idx_created_at (created_at)
);

CREATE TABLE IF NOT EXISTS analytics_cache (
  id INT AUTO_INCREMENT PRIMARY KEY,
  metric_type VARCHAR(50),
  metric_key VARCHAR(100),
  metric_value INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_metric_type (metric_type),
  INDEX idx_updated_at (updated_at)
);
```

### 2. Backend Configuration

```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your settings:
```
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password_here
MYSQL_DATABASE=rws_chatbot
PORT=5000
```

Then install dependencies and start the server:
```bash
npm install
npm run dev
```

The backend will run on http://localhost:5000

### 3. Chatbot Frontend

In a new terminal:
```bash
cd chatbot
npm install
npm run dev
```

Access the chatbot at http://localhost:3000

### 4. Analytics Dashboard

In another terminal:
```bash
cd dashboard
npm install
npm run dev
```

View analytics at http://localhost:3001

## How to Use

### Chatbot Features
- Ask about RWS attractions and facilities
- Report issues or complaints
- Get information about dining options
- The Iron Man avatar responds with different expressions based on the conversation

Example queries:
- "What attractions are available?"
- "Tell me about Universal Studios"
- "The queue at the restaurant is really long"

### Dashboard Features
- See sentiment breakdown (positive/negative/neutral/mixed)
- View top complaint categories
- Monitor recent customer feedback
- Auto-refreshes every 5 minutes

## Tech Stack

**Frontend:** React 18 + Vite + Framer Motion (for avatar animations)  
**Backend:** Node.js + Express  
**AI Model:** Local inference via LM Studio (currently using Gemma 3 4B)  
**Database:** MySQL  
**Charts:** Recharts library

## Project Structure

```
rws-digital-chatbot/
├── backend/
│   ├── src/
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── db/             # Database connection
│   │   └── data/           # Knowledge base JSON
│   └── package.json
├── chatbot/
│   ├── src/
│   │   ├── components/     # Avatar and chat UI
│   │   └── hooks/          # Custom React hooks
│   └── package.json
└── dashboard/
    ├── src/
    │   └── components/     # Analytics charts
    └── package.json
```

## Customization

### Adding More Attractions

Edit `backend/src/data/knowledge-base.json` and add new entries:

```json
{
  "id": 8,
  "name": "Your New Attraction",
  "description": "Description here",
  "location": "Location info",
  "ar_experience": "AR details"
}
```

### Changing Avatar Appearance

The avatar is defined in `chatbot/src/components/Avatar/IronManAvatar.jsx`. You can modify:
- Color scheme (lines 5-25)
- SVG shapes
- Animation states
- Expression timings

### Adjusting Sentiment Analysis

Sentiment keywords are in `backend/src/services/feedback.js`. The `analyzeSentiment()` function uses keyword matching - you can add or modify keywords as needed.

## API Endpoints

### POST /api/chat
Send a message and get a response.

Request:
```json
{
  "message": "What's at Universal Studios?",
  "sessionId": "unique_session_id",
  "history": []
}
```

Response:
```json
{
  "response": "Universal Studios Singapore features...",
  "success": true,
  "avatar_state": "speaking"
}
```

### GET /api/analytics
Get aggregated analytics data.

Query params: `?time_range=last_hour|last_day|last_week`

Response:
```json
{
  "total_messages": 45,
  "sentiment_breakdown": {
    "positive": 20,
    "negative": 10,
    "neutral": 15
  },
  "top_issues": [
    {"topic": "queue", "count": 8}
  ],
  "recent_feedback": [...]
}
```

## Common Issues

**MySQL connection errors**
- Double check your .env credentials
- Make sure MySQL server is running
- Verify the database exists

**Frontend can't reach backend**
- Backend should be on port 5000
- Check the proxy settings in vite.config.js
- CORS is enabled by default

**LM Studio not responding**
- Make sure LM Studio is running
- Check that a model is loaded
- Verify the API endpoint in backend/src/config.js

## Notes

- The system uses LM Studio for local AI inference instead of cloud APIs
- Currently configured for Gemma 3 4B model but you can swap in other models
- Feedback is automatically analyzed for sentiment and categorized
- Session IDs track individual user conversations

## License

MIT
