import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../utils/api';
import { CategoryList } from '../components/CategoryList';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorBoundary } from '../components/ErrorBoundary';

const CategoriesPage = () => {
  const { data, error } = useSWR('/api/categories', fetcher);

  if (error) return <div>Error loading categories</div>;
  if (!data) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <CategoryList categories={data} />
    </ErrorBoundary>
  );
};

export default CategoriesPage;