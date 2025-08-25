import { User, Patient, Appointment } from './models';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  create(user: User): Promise<User>;
}

export interface PatientRepository {
  findById(id: string): Promise<Patient | null>;
  create(patient: Patient): Promise<Patient>;
}

export interface AppointmentRepository {
  findById(id: string): Promise<Appointment | null>;
  create(appointment: Appointment): Promise<Appointment>;
}