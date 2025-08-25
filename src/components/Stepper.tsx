import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${index <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
            {index + 1}
          </div>
          {index < steps.length - 1 && (
            <div className="flex-1 border-t-2 border-gray-300 mx-2" />
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
