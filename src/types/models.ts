export interface User {
  id: string;
  name: string;
  role: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  medicalHistory: string;
}

export interface Appointment {
  id: string;
  date: Date;
  patientId: string;
  doctorId: string;
}