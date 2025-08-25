import React from 'react';
import classNames from 'classnames';

interface TooltipProps {
  text: string;
  position?: 'top' | 'right' | 'bottom' | 'left';
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, position = 'top', children }) => {
  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
  };

  return (
    <div className="relative inline-block">
      {children}
      <div
        className={classNames('absolute z-10 p-2 text-xs text-white bg-black rounded shadow-lg whitespace-nowrap', positionClasses[position])}
        role="tooltip"
        aria-label={text}
      >
        {text}
      </div>
    </div>
  );
};

export default Tooltip;