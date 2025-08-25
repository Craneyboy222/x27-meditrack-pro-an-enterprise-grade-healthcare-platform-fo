export type UserRole = 'DOCTOR' | 'NURSE' | 'ADMIN' | 'PATIENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  scheduledDate: Date;
}

// Add more types as needed