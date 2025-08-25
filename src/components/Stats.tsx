import React from 'react';

interface StatProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}

const Stats: React.FC<{ stats: StatProps[] }> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="p-4 bg-white shadow rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {stat.icon}
            </div>
            <div className="ml-4">
              <dt className="text-sm font-medium text-gray-500 truncate">
                {stat.label}
              </dt>
              <dd className="mt-1 text-xl font-semibold text-gray-900">
                {stat.value}
              </dd>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
