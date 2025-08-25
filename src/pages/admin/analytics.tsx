import React from 'react';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const AdminAnalyticsPage = () => {
  return (
    <ErrorBoundary>
      <AnalyticsDashboard />
    </ErrorBoundary>
  );
};

export default AdminAnalyticsPage;