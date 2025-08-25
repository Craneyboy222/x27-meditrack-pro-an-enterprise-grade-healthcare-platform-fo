# API Endpoints

## Authentication
- **POST** `/auth/login` - Authenticate user and return JWT.

## Users
- **GET** `/users` - Retrieve a list of users.
- **POST** `/users` - Create a new user.
- **GET** `/users/{id}` - Retrieve user details by ID.
- **PUT** `/users/{id}` - Update user details.
- **DELETE** `/users/{id}` - Delete a user.

## Appointments
- **GET** `/appointments` - Retrieve a list of appointments.
- **POST** `/appointments` - Create a new appointment.
- **GET** `/appointments/{id}` - Retrieve appointment details by ID.
- **PUT** `/appointments/{id}` - Update appointment details.
- **DELETE** `/appointments/{id}` - Cancel an appointment.

## Prescriptions
- **GET** `/prescriptions` - Retrieve prescriptions.
- **POST** `/prescriptions` - Create a new prescription.

## Billing
- **GET** `/billing` - Retrieve billing information.
- **POST** `/billing` - Process a new billing transaction.