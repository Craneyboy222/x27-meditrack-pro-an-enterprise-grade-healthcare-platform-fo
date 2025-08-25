import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import { ProductManagement } from '../../components/ProductManagement';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const AdminProductsPage = () => {
  const { data, error } = useSWR('/api/admin/products', fetcher);

  if (error) return <div>Error loading products</div>;
  if (!data) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <ProductManagement products={data} />
    </ErrorBoundary>
  );
};

export default AdminProductsPage;