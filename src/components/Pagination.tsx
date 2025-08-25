import React from 'react';
import classNames from 'classnames';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <nav aria-label="Pagination" className="flex justify-center">
      <ul className="inline-flex items-center -space-x-px">
        <li>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            className={classNames(
              'px-3 py-1 ml-0 leading-tight text-gray-500 bg-white border rounded-l-lg border-gray-300 hover:bg-gray-100 hover:text-gray-700',
              { 'cursor-not-allowed opacity-50': currentPage === 1 }
            )}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            Previous
          </button>
        </li>
        {Array.from({ length: totalPages }, (_, index) => (
          <li key={index}>
            <button
              onClick={() => handlePageChange(index + 1)}
              className={classNames(
                'px-3 py-1 leading-tight border border-gray-300 hover:bg-gray-100 hover:text-gray-700',
                { 'bg-blue-500 text-white': currentPage === index + 1 }
              )}
              aria-current={currentPage === index + 1 ? 'page' : undefined}
              aria-label={`Page ${index + 1}`}
            >
              {index + 1}
            </button>
          </li>
        ))}
        <li>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            className={classNames(
              'px-3 py-1 leading-tight text-gray-500 bg-white border rounded-r-lg border-gray-300 hover:bg-gray-100 hover:text-gray-700',
              { 'cursor-not-allowed opacity-50': currentPage === totalPages }
            )}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;