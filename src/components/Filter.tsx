import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selectedOptions: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const handleCheckboxChange = (option: string, isChecked: boolean) => {
    const newSelections = isChecked
      ? [...selectedOptions, option]
      : selectedOptions.filter(item => item !== option);

    setSelectedOptions(newSelections);
    onFilterChange(newSelections);
  };

  const [selectedOptions, setSelectedOptions] = React.useState<string[]>([]);

  return (
    <div>
      {options.map(option => (
        <div key={option} className="flex items-center">
          <input
            type="checkbox"
            id={option}
            name={option}
            checked={selectedOptions.includes(option)}
            onChange={(e) => handleCheckboxChange(option, e.target.checked)}
          />
          <label htmlFor={option} className="ml-2">
            {option}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Filter;
