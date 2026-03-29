# ✅ RWS Chatbot - Quick Start Checklist

## 🎯 Before You Start

- [ ] You have Node.js 18+ installed
- [ ] MySQL Server is running and accessible
- [ ] You have Google Gemini API key (free from https://aistudio.google.com/)

---

## 🚀 IMMEDIATE ACTION ITEMS (Do These First!)

### 1️⃣ Get Your Gemini API Key
```
1. Go to https://aistudio.google.com/
2. Click "Get API Key"
3. Copy the key to clipboard
4. Keep it safe!
```

### 2️⃣ Create MySQL Database
```sql
-- Open MySQL terminal or client
-- Paste this entire block:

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

-- Done! ✅
```

### 3️⃣ Configure Backend

Edit `rws-digital-chatbot/backend/.env`:

```
GEMINI_API_KEY=PASTE_YOUR_KEY_HERE_NO_QUOTES
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=YOUR_PASSWORD_HERE
MYSQL_DATABASE=rws_chatbot
PORT=5000
NODE_ENV=development
```

Save and close file.

---

## 🔥 START THE APPLICATION

### Terminal 1: Start Backend

```bash
cd rws-digital-chatbot/backend
npm run dev
```

⏳ Wait for: `Server running on port 5000`

✅ Backend ready!

---

### Terminal 2: Start Chatbot (New Terminal Window)

```bash
cd rws-digital-chatbot/chatbot
npm run dev
```

⏳ Wait for: `Port 3000 ready`

✅ Chatbot ready!

---

### Terminal 3: Start Dashboard (New Terminal Window)

```bash
cd rws-digital-chatbot/dashboard
npm run dev
```

⏳ Wait for: `Port 3001 ready`

✅ Dashboard ready!

---

## 🎮 TEST THE SYSTEM

### Test Chatbot

1. Open http://localhost:3000
2. You should see Iron Man avatar
3. Type: `"Hello, what can you do?"`
4. Watch avatar animate and respond

### Test Dashboard

1. Open http://localhost:3001
2. You should see empty stats (no feedback yet)
3. Go back to chatbot and send more messages
4. Send feedback like: `"The queue is too long"`
5. Switch to dashboard and refresh
6. You should see feedback appear!

### Test End-to-End

1. **Chatbot Tab**: Send 5 different messages
2. **Wait**: 5 seconds
3. **Dashboard Tab**: Refresh (or wait for auto-refresh)
4. **Verify**: All messages appear in "Recent Feedback"

---

## ✨ Quick Features Demo

Try these messages in the chatbot:

```
1. "What attractions are available?"
   → Bot responds with venues list

2. "Tell me about USS"
   → Bot provides USS information

3. "The queue at Burger King is 30 mins, pretty frustrated"
   → Sentiment: NEGATIVE
   → Topic: QUEUE
   → Location: Burger King
   → Appears in dashboard!

4. "I really enjoyed the Merlion experience!"
   → Sentiment: POSITIVE
   → Topic: EXPERIENCE
   → Location: Merlion Park

5. "Can I book attractions?"
   → Bot responds based on knowledge
```

---

## 📱 Test on Mobile

1. Find your computer's IP: `ipconfig` (Windows) or `ifconfig` (Mac)
2. On your phone, open: `http://YOUR_IP:3000`
3. Test the chat - should be fully responsive!

---

## 🐛 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot connect to MySQL" | Check MySQL is running: `mysql -u root -p` |
| "Gemini API Error" | Check API key in `.env` has no spaces |
| "Port 5000 in use" | Kill process or change port in config |
| "Frontend blank" | Clear cache (Ctrl+Shift+Del), refresh |
| "No messages in dashboard" | Check MySQL, verify backend is running |

---

## 📊 Understanding the Data Flow

```
You type in Chatbot
    ↓
Message sent to Backend API
    ↓
Gemini AI generates response
    ↓
Backend extracts: sentiment, topic, location
    ↓
Data stored in MySQL
    ↓
Response shown in Chatbot with avatar animation
    ↓
Dashboard fetches data from API
    ↓
Charts & stats update automatically
```

---

## 🎬 Recording Demo Videos

When you're ready to record:

1. ✅ All 3 servers running (check all terminals)
2. ✅ Test a message and verify it shows in both apps
3. ✅ Open screen recorder (OBS, ShareX, etc.)
4. ✅ Record conversation in chatbot
5. ✅ Show dashboard updating in real-time
6. ✅ Test on mobile if needed
7. ✅ Export video

**Pro Tips for Recording:**
- Use OBS Studio (free)
- Arrange windows side-by-side for split-screen
- Slow down your typing for clarity
- Add title screen and voice-over
- Test response times before recording

---

## 📚 Documentation

After getting it running:

- **Full Setup**: Read `SETUP_GUIDE.md` for detailed instructions
- **Features**: Read `README.md` for complete documentation
- **What Was Built**: Read `IMPLEMENTATION_SUMMARY.md`

---

## 🎯 Success Checklist

After setup, you should be able to:

- [ ] Open http://localhost:3000 and see Iron Man avatar
- [ ] Type a message and get a response < 2 seconds
- [ ] See avatar change expressions (thinking → speaking → happy)
- [ ] Open http://localhost:3001 and see dashboard
- [ ] Send complaint message and see it in dashboard within 5 min
- [ ] Test on mobile browser (fully responsive)
- [ ] Record a demo video showing the full flow

---

## 🎬 Next Steps After Success

1. **Add RWS Data**: Update knowledge base with your documentation
2. **Record Videos**: Create desktop and mobile recordings
3. **Test Gemini**: Ask various questions to test AI responses
4. **Deploy** (Optional): Push to production servers
5. **Presentation**: Showcase to stakeholders

---

## 🆘 Still Having Issues?

1. Check **Terminal Output**: Look for error messages
2. Check **Browser Console**: F12 → Console tab
3. Check **MySQL**: Run `SELECT * FROM feedback_logs;`
4. Try **Restart**: Kill all terminals and start fresh
5. Read **SETUP_GUIDE.md**: Full troubleshooting section

---

## ✅ YOU'RE ALL SET!

Your RWS Digital Chatbot is now ready to use! 🚀

- 🤖 Intelligent AI chatbot with Iron Man avatar
- 📊 Real-time analytics dashboard
- 📱 Mobile-optimized responsive design
- 💾 Automatic feedback storage and analysis
- 🎯 Production-ready architecture

**Status**: ✅ COMPLETE AND READY TO DEMO

Time to start: ~5 minutes
First test: ~30 seconds after servers are ready

Go forth and amaze them! 🌟
