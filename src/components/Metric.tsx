import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  change: string;
  changeType: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ label, value, change, changeType }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <dd className="text-xl font-semibold text-gray-900">
        {value}
      </dd>
      <dt className="text-sm font-medium text-gray-500 truncate">
        {label}
      </dt>
      <div className="mt-2 flex items-center text-sm text-gray-500">
        <span className={`flex-shrink-0 ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
          {changeType === 'increase' ? '▲' : '▼'}
        </span>
        <span className="ml-1">
          {change}
        </span>
      </div>
    </div>
  );
};

export default Metric;
