import React from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import { CategoryDetail } from '../../components/CategoryDetail';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorBoundary } from '../../components/ErrorBoundary';

const CategoryDetailPage = () => {
  const { query } = useRouter();
  const { id } = query;
  const { data, error } = useSWR(id ? `/api/categories/${id}` : null, fetcher);

  if (error) return <div>Error loading category details</div>;
  if (!data) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <CategoryDetail category={data} />
    </ErrorBoundary>
  );
};

export default CategoryDetailPage;