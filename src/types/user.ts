/* User types */

/**
 * Enum representing user roles in the system.
 */
export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  PATIENT = 'PATIENT'
}

/**
 * Interface representing a base user in the system.
 */
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface for doctor-specific fields.
 */
export interface Doctor extends User {
  specialty: string;
}

/**
 * Interface for patient-specific fields.
 */
export interface Patient extends User {
  medicalHistory: string[];
  insuranceId: string;
}