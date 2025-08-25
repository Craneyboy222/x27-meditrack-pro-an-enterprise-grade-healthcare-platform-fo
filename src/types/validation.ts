/* Validation types */

/**
 * Interface for validation result.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Interface for validation rules.
 */
export interface ValidationRules {
  [key: string]: (value: any) => ValidationResult;
}