import React from 'react';
import { AreaChart as RechartsAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AreaChartProps {
  data: { date: string; value: number; }[];
  color: string;
  ariaLabel: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, color, ariaLabel }) => {
  if (!data.length) return <div role="alert">No data available</div>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsAreaChart data={data} aria-label={ariaLabel}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke={color} fill={color} />
      </RechartsAreaChart>
    </ResponsiveContainer>
  );
};

export default AreaChart;
