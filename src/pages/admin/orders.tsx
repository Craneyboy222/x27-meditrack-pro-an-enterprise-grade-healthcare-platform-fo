import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import { OrderManagement } from '../../components/OrderManagement';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const AdminOrdersPage = () => {
  const { data, error } = useSWR('/api/admin/orders', fetcher);

  if (error) return <div>Error loading orders</div>;
  if (!data) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <OrderManagement orders={data} />
    </ErrorBoundary>
  );
};

export default AdminOrdersPage;