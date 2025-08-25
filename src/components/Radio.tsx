import React from 'react';

interface RadioProps {
  label: string;
  name: string;
  options: { value: string; label: string; }[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, options, selectedValue, onChange, ariaLabel }) => {
  return (
    <div className="mb-4">
      <fieldset>
        <legend className="block text-sm font-medium text-gray-700">{label}</legend>
        {options.map((option) => (
          <div key={option.value} className="flex items-center mt-2">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={onChange}
              aria-label={ariaLabel + ' ' + option.label}
              className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <label className="ml-3 block text-sm text-gray-900">
              {option.label}
            </label>
          </div>
        ))}
      </fieldset>
    </div>
  );
};

export default Radio;
