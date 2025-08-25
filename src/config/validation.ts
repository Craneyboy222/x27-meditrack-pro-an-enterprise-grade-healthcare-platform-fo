import { body, param, query } from 'express-validator';

export const userValidationRules = () => [
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
];

export const appointmentValidationRules = () => [
  body('date').isISO8601().toDate().withMessage('Invalid date format'),
  body('patientId').isUUID().withMessage('Invalid patient ID')
];