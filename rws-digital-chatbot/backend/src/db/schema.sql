-- Create database
CREATE DATABASE IF NOT EXISTS rws_chatbot;
USE rws_chatbot;

-- Feedback logs table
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

-- Analytics summary (can be pre-computed for faster queries)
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
