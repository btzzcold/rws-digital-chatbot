import React from 'react';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import './Dashboard.css';

const COLORS = {
  positive: '#4CAF50',
  neutral: '#FFC107',
  negative: '#FF5252',
  mixed: '#2196F3',
};

const SentimentChart = ({ data }) => {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="chart-container empty">
        <p>No data available yet</p>
      </div>
    );
  }

  const chartData = Object.entries(data).map(([sentiment, count]) => ({
    name: sentiment.charAt(0).toUpperCase() + sentiment.slice(1),
    value: count,
    fill: COLORS[sentiment] || '#ccc',
  }));

  return (
    <div className="chart-container">
      <h3>📊 Sentiment Breakdown</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

const IssuesChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container empty">
        <p>No issues reported yet</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h3>⚠️ Top Issues</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="topic" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#FF9800" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const RecentFeedback = ({ feedback }) => {
  if (!feedback || feedback.length === 0) {
    return (
      <div className="feedback-container empty">
        <p>No feedback yet</p>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <h3>💬 Recent Feedback</h3>
      <div className="feedback-list">
        {feedback.slice(0, 5).map((item, idx) => (
          <div key={idx} className={`feedback-item sentiment-${item.sentiment}`}>
            <div className="feedback-header">
              <span className="sentiment-badge">{item.sentiment.toUpperCase()}</span>
              <span className="feedback-topic">{item.topic}</span>
            </div>
            <p className="feedback-text">{item.message}</p>
            <span className="feedback-location">{item.location}</span>
            <span className="feedback-time">{new Date(item.created_at).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatsCards = ({ total, sentimentData }) => {
  const positiveCount = sentimentData?.positive || 0;
  const negativeCount = sentimentData?.negative || 0;

  return (
    <div className="stats-cards">
      <div className="stat-card">
        <div className="stat-value">{total}</div>
        <div className="stat-label">Total Feedback</div>
      </div>
      <div className="stat-card positive">
        <div className="stat-value">{positiveCount}</div>
        <div className="stat-label">Positive</div>
      </div>
      <div className="stat-card negative">
        <div className="stat-value">{negativeCount}</div>
        <div className="stat-label">Negative</div>
      </div>
    </div>
  );
};

export { SentimentChart, IssuesChart, RecentFeedback, StatsCards };
