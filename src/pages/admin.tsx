import React from 'react';
import { AdminDashboard } from '../components/AdminDashboard';
import { ErrorBoundary } from '../components/ErrorBoundary';

const AdminPage = () => {
  return (
    <ErrorBoundary>
      <AdminDashboard />
    </ErrorBoundary>
  );
};

export default AdminPage;