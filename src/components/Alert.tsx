import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={classNames('alert', `alert-${type}`, 'p-4 rounded-md shadow-md')}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        aria-label="Close alert"
        className="ml-4 text-sm text-gray-600 hover:text-gray-800"
      >
        &times;
      </button>
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'info', 'warning']).isRequired,
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Alert;