import React from 'react';
import PropTypes from 'prop-types';
import TimePicker from 'react-time-picker';

interface TimePickerProps {
  time: string;
  onChange: (time: string) => void;
  className?: string;
}

const TimePickerComponent: React.FC<TimePickerProps> = ({ time, onChange, className }) => {
  return (
    <TimePicker
      onChange={onChange}
      value={time}
      className={className}
      aria-label="time picker"
    />
  );
};

TimePickerComponent.propTypes = {
  time: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default TimePickerComponent;
