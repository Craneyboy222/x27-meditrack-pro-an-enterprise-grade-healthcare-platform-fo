/* TypeScript types */
export type UserRole = 'Doctor' | 'Nurse' | 'Admin' | 'Patient';
export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  isActive: boolean;
}
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: Date;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}
// Add additional type definitions as necessary