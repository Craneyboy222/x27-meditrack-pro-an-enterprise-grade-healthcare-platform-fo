import React from 'react';

interface TableProps {
  columns: { header: string; accessor: string; }[];
  data: { [key: string]: string; }[];
  ariaLabel: string;
}

const Table: React.FC<TableProps> = ({ columns, data, ariaLabel }) => {
  return (
    <table className="min-w-full divide-y divide-gray-200" aria-label={ariaLabel}>
      <thead className="bg-gray-50">
        <tr>
          {columns.map((column) => (
            <th
              key={column.accessor}
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((column) => (
              <td key={column.accessor} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {row[column.accessor]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
