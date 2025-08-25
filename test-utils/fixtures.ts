export const userFixture = {
  name: 'Test User',
  email: 'testuser@example.com',
  role: 'PATIENT'
};

export const appointmentFixture = {
  doctorId: 1,
  patientId: 1,
  date: new Date().toISOString()
};

export const patientFixture = {
  name: 'John Doe',
  dob: new Date('1980-01-01')
};