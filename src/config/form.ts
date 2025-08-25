/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    passwordMinLength: 8,
    requiredFieldMessage: 'This field is required.'
  },
  dateFormat: 'MM/DD/YYYY',
  timeFormat: 'HH:mm'
};