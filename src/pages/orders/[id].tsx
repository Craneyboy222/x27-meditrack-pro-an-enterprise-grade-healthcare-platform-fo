import React from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import { OrderDetail } from '../../components/OrderDetail';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const OrderDetailPage = () => {
  const { query } = useRouter();
  const { id } = query;
  const { data, error } = useSWR(id ? `/api/orders/${id}` : null, fetcher);

  if (error) return <div>Error loading order details</div>;
  if (!data) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <OrderDetail order={data} />
    </ErrorBoundary>
  );
};

export default OrderDetailPage;