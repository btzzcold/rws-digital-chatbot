import React, { useState, useEffect } from 'react';
import { SentimentChart, IssuesChart, RecentFeedback, StatsCards } from './components/Dashboard';
import './App.css';

function App() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/analytics?time_range=last_hour');
      if (!response.ok) throw new Error('Failed to fetch analytics');

      const data = await response.json();
      setAnalytics(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch immediately
    fetchAnalytics();

    // Set up auto-refresh every 5 minutes
    const interval = setInterval(fetchAnalytics, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <div className="dashboard-page">
        {/* Header */}
        <div className="header">
          <h1>📈 RWS Analytics Dashboard</h1>
          <div className="header-info">
            <p>Real-time customer feedback insights</p>
            <p className="last-updated">Last updated: {lastUpdated.toLocaleTimeString()}</p>
          </div>
        </div>

        {/* Content */}
        <div className="dashboard-content">
          {loading && analytics === null ? (
            <div className="loading">Loading analytics...</div>
          ) : analytics ? (
            <>
              <StatsCards total={analytics.total_messages} sentimentData={analytics.sentiment_breakdown} />

              <div className="charts-row">
                <div className="chart-half">
                  <SentimentChart data={analytics.sentiment_breakdown} />
                </div>
                <div className="chart-half">
                  <IssuesChart data={analytics.top_issues || []} />
                </div>
              </div>

              <RecentFeedback feedback={analytics.recent_feedback || []} />
            </>
          ) : (
            <div className="error">Failed to load analytics</div>
          )}
        </div>

        {/* Footer */}
        <div className="footer">
          <p>Auto-refreshes every 5 minutes • Last update: {lastUpdated.toLocaleTimeString()}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
