import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { title: string; content: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps.map(step => step.title)} currentStep={currentStep} />
      <div className="mt-4">{steps[currentStep].content}</div>
      <div className="mt-4 flex justify-between">
        <button disabled={currentStep === 0} onClick={prevStep} className="btn btn-secondary">
          Previous
        </button>
        <button disabled={currentStep === steps.length - 1} onClick={nextStep} className="btn btn-primary">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
