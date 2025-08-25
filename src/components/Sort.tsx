import React from 'react';

interface SortProps {
  options: { label: string; value: string }[];
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(event.target.value);
  };

  return (
    <div>
      <select onChange={handleChange} className="border rounded p-2">
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
