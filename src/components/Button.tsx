import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ onClick, children, type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded bg-blue-500 text-white ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;