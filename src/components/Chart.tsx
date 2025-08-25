import React from 'react';
import PropTypes from 'prop-types';
import { Line } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={className} aria-label="chart">
      <Line data={data} options={options} />
    </div>
  );
};

Chart.propTypes = {
  data: PropTypes.object.isRequired,
  options: PropTypes.object.isRequired,
  className: PropTypes.string,
};

export default Chart;
