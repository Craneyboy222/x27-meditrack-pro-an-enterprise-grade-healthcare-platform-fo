import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function useValidation<T>(values: T, validate: (values: T) => ValidationResult) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateValues = () => {
    const { isValid, errors } = validate(values);
    setErrors(errors);
    return isValid;
  };

  return { errors, validateValues };
}