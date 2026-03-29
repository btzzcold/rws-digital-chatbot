# 🚀 RWS Chatbot - Setup & Run Guide

## ⚙️ Prerequisites Checklist

Before starting, make sure you have:

- [ ] Node.js 18+ installed (`node --version`)
- [ ] MySQL Server running (`mysql --version`)
- [ ] Google Gemini API Key (get free at https://aistudio.google.com/)

---

## 📋 Step-by-Step Setup

### Step 1: Create MySQL Database

Open MySQL and run:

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

### Step 2: Configure Backend

1. Open `backend/.env`:
   ```
   GEMINI_API_KEY=paste_your_api_key_here
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=your_password_here
   MYSQL_DATABASE=rws_chatbot
   PORT=5000
   NODE_ENV=development
   ```

2. Save the file

### Step 3: Start Backend Server

```bash
cd backend
npm install   # (if not done)
npm run dev
```

Expected output:
```
Server running on port 5000
Environment: development
```

✅ **Backend is ready!** (http://localhost:5000)

### Step 4: Start Chatbot Frontend

Open a new terminal:

```bash
cd chatbot
npm install   # (if not done)
npm run dev
```

Expected output:
```
Port 3000 ready in 200ms
VITE v4.3.9 ready in XXXms
```

✅ **Chatbot is ready!** (http://localhost:3000)

### Step 5: Start Dashboard Frontend

Open another new terminal:

```bash
cd dashboard
npm install   # (if not done)
npm run dev
```

Expected output:
```
Port 3001 ready in 200ms
VITE v4.3.9 ready in XXXms
```

✅ **Dashboard is ready!** (http://localhost:3001)

---

## ✅ Testing the Setup

### Test 1: Chatbot

1. Open http://localhost:3000 in your browser
2. You should see Iron Man avatar with welcome message
3. Type: "Hello, what attractions are there?"
4. You should see:
   - Avatar states: listening → thinking → speaking → happy
   - Bot response with attraction info
   - Message stored in chat

### Test 2: Dashboard

1. Open http://localhost:3001
2. You should see:
   - Statistics cards (total feedback, positive, negative)
   - Sentiment pie chart (should be empty initially)
   - Top issues bar chart
   - Recent feedback list

### Test 3: End-to-End Flow

1. **Chatbot**: Send a message like "The queue at Burger King is too long"
2. **Wait**: 5 seconds for auto-refresh
3. **Dashboard**: Refresh or wait for auto-update
4. **Verify**: New feedback appears in recent feedback list

---

## 📱 Testing on Mobile

1. Find your computer's IP address (run `ipconfig` on Windows, `ifconfig` on Mac/Linux)
2. Open `http://YOUR_IP:3000` on your phone
3. Test the chat interface and responsive design

---

## 🐛 Troubleshooting

### "Cannot connect to MySQL"
- Check MySQL is running
- Verify credentials in `.env`
- Run: `mysql -u root -p` to test connection

### "Gemini API Error"
- Copy API key correctly (no extra spaces)
- Check rate limit (60 requests/minute free tier)
- Ensure internet connection

### "Port already in use"
- Backend: `netstat -ano | findstr :5000` (Windows) or `lsof -i :5000` (Mac)
- Chatbot: Change port in `chatbot/vite.config.js`
- Kill conflicting process

### "Frontend showing blank page"
- Check console for errors (F12)
- Ensure backend is running
- Clear browser cache (Ctrl+Shift+Delete)

### "Messages not appearing in dashboard"
- Verify MySQL table was created
- Check backend console for errors
- Manually test: `http://localhost:5000/api/analytics`

---

## 🎯 Ready for Demo?

When you're ready to record your demo video:

1. ✅ Ensure all 3 servers are running
2. ✅ Test the chat flow (send a few messages)
3. ✅ Check dashboard is updating
4. ✅ Test on mobile browser
5. ✅ Use screen recording software (OBS, ShareX, etc.)
6. ✅ Record desktop and mobile versions separately

---

## 📚 Project Structure

```
rws-digital-chatbot/
├── backend/              # Express API + Gemini integration
│   ├── src/
│   │   ├── server.js     # Main server
│   │   ├── routes/       # API endpoints
│   │   ├── services/     # Gemini, feedback, analytics
│   │   ├── db/           # MySQL connection
│   │   └── data/         # Knowledge base
│   └── .env              # Your credentials here ⚠️
│
├── chatbot/              # React chatbot frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/   # Avatar, Chat, Layout
│   │   └── hooks/        # useChat hook
│   └── index.html
│
├── dashboard/            # React dashboard frontend
│   ├── src/
│   │   ├── App.jsx
│   │   └── components/   # Charts, stats, feedback
│   └── index.html
│
└── README.md             # Full documentation
```

---

## 🎬 Next Steps After Setup

1. **Chat with the Bot**: Ask questions and watch the avatar react
2. **Check Feedback**: Look at sentiment breakdown in dashboard
3. **Add Custom Data**: Update knowledge base with real RWS data
4. **Record Demo**: Create screen recordings for your presentation
5. **Deploy (Optional)**: Push to production servers

---

Need help? Check README.md for detailed documentation!
