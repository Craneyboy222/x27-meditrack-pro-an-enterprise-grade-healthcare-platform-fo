import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import { UserManagement } from '../../components/UserManagement';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const AdminUsersPage = () => {
  const { data, error } = useSWR('/api/admin/users', fetcher);

  if (error) return <div>Error loading users</div>;
  if (!data) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <UserManagement users={data} />
    </ErrorBoundary>
  );
};

export default AdminUsersPage;