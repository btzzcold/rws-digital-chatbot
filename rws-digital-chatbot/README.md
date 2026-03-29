# RWS Digital Chatbot Prototype

A complete interactive chatbot system for Resorts World Sentosa featuring an Iron Man avatar, real-time feedback analytics, and Gemini AI integration.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MySQL Server
- Google Gemini API Key (free at https://aistudio.google.com/)

### 1. Setup MySQL Database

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

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env and add your credentials:
# GEMINI_API_KEY=your_key_here
# MYSQL_HOST=localhost
# MYSQL_USER=root
# MYSQL_PASSWORD=your_password
# MYSQL_DATABASE=rws_chatbot

npm install
npm run dev  # Runs on http://localhost:5000
```

### 3. Chatbot Frontend Setup

```bash
cd chatbot
npm install
npm run dev  # Runs on http://localhost:3000
```

### 4. Dashboard Frontend Setup

```bash
cd dashboard
npm install
npm run dev  # Runs on http://localhost:3001
```

## 📱 Using the Application

### Chatbot (http://localhost:3000)
- Ask about attractions: "What attractions are available?"
- Ask about dining: "Tell me about dining options"
- Report issues: "The queue at Burger King is too long"
- The Iron Man avatar reacts to your messages with different expressions

### Dashboard (http://localhost:3001)
- View sentiment breakdown in real-time
- See top issues by category and location
- View recent customer feedback
- Auto-refreshes every 5 minutes

## 🏗️ Architecture

```
Frontend (React)
    ↓ HTTP/Fetch
Backend (Express + Gemini API)
    ↓ Query
MySQL Database
```

### Feedback Flow
1. User sends message → Stored in MySQL
2. Sentiment & Topic extracted via keyword analysis
3. Location inferred from message content
4. Dashboard aggregates feedback → Shows insights

## 🎨 Features

- **Iron Man Avatar**: 2D SVG with Framer Motion animations (idle, thinking, speaking, happy, error states)
- **Real-time Chat**: Conversational interface with message history
- **AI-Powered**: Google Gemini API for natural language understanding
- **Feedback Analytics**: Automatic sentiment analysis and categorization
- **Mobile Optimized**: Fully responsive (<2s response times)
- **Knowledge Base**: Pre-loaded with RWS attractions and facilities
- **AR Integration**: Placeholder buttons linking to Figma prototypes

## 📊 Dashboard Analytics

- **Sentiment Breakdown**: Pie chart showing positive/negative/neutral/mixed
- **Top Issues**: Bar chart of issue categories
- **Recent Feedback**: Timeline of latest customer feedback
- **Statistics**: Total messages, positive/negative counts
- **Auto-refresh**: Updates every 5 minutes

## 🔧 Customization

### Add More Attractions

Edit `backend/src/data/knowledge-base.json`:
```json
{
  "id": 8,
  "name": "New Attraction",
  "description": "...",
  "location": "...",
  "ar_experience": "..."
}
```

### Modify Avatar

Edit `chatbot/src/components/Avatar/IronManAvatar.jsx` to change:
- Colors
- Expressions
- Animation timings
- SVG shape

### Change Sentiment Keywords

Edit `backend/src/services/feedback.js` in `analyzeSentiment()` function to add/remove keywords

## 🐛 Troubleshooting

**MySQL Connection Error**
- Check credentials in `.env`
- Ensure MySQL server is running
- Verify database exists

**Gemini API Error**
- Verify API key in `.env`
- Check rate limits (60 req/min for free tier)
- Ensure internet connection

**Frontend Not Loading**
- Check proxy in vite.config.js
- Ensure backend is running on port 5000
- Clear browser cache

## 📹 Demo Video Recording

1. Start all three servers:
   - Backend: `npm run dev` (port 5000)
   - Chatbot: `npm run dev` (port 3000)
   - Dashboard: `npm run dev` (port 3001)

2. **Desktop Demo**:
   - Open http://localhost:3000 in desktop browser
   - Open http://localhost:3001 in another tab
   - Send messages → show avatar reactions → show dashboard updates

3. **Mobile Demo**:
   - Open http://localhost:3000 on mobile device (use your computer's IP)
   - Repeat chat flow
   - Show dashboard on another device

4. **Recording Tips**:
   - Use OBS Studio or similar for screen recording
   - Capture both windows side-by-side
   - Test response times before recording
   - Create a script of example conversations

## 📝 API Endpoints

### POST /api/chat
```json
{
  "message": "What attractions are available?",
  "sessionId": "session_123",
  "history": [{ "role": "user", "content": "..." }]
}
```

Response:
```json
{
  "response": "...",
  "success": true,
  "avatar_state": "speaking"
}
```

### GET /api/analytics?time_range=last_hour
Response:
```json
{
  "total_messages": 45,
  "sentiment_breakdown": { "positive": 20, "negative": 10, "neutral": 15 },
  "top_issues": [{ "topic": "queue", "count": 8 }],
  "recent_feedback": [...]
}
```

## 🚢 Deployment (Optional)

### Frontend Deployment
```bash
npm run build
# Upload dist/ folder to Vercel, Netlify, or any static host
```

### Backend Deployment
- Host on Railway, Heroku, or AWS
- Update `.env` with production values
- Use production MySQL instance

## 📄 License

MIT

---

**Built for**: Resorts World Sentosa Digital Transformation Project
**Last Updated**: March 2026
