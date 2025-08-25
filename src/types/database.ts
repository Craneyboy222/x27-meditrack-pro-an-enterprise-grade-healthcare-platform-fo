/* Database types */

/**
 * Interface for a database record.
 */
export interface DatabaseRecord {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface for a user record in the database.
 */
export interface UserRecord extends DatabaseRecord {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}

/**
 * Interface for a patient record in the database.
 */
export interface PatientRecord extends UserRecord {
  medicalHistory: string[];
  insuranceId: string;
}

/**
 * Interface for an appointment record in the database.
 */
export interface AppointmentRecord extends DatabaseRecord {
  doctorId: string;
  patientId: string;
  date: Date;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}