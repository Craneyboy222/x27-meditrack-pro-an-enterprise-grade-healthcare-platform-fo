import React from 'react';
import { Pie, PieChart as RechartsPieChart, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface PieChartProps {
  data: { name: string; value: number; }[];
  colors: string[];
  ariaLabel: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, colors, ariaLabel }) => {
  if (!data.length) return <div role="alert">No data available</div>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsPieChart aria-label={ariaLabel}>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
};

export default PieChart;
