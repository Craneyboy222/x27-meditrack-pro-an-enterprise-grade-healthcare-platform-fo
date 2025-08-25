# API Reference

This document provides a detailed reference for all API operations available in MediTrack Pro.

## Authentication

### POST /auth/login
Authenticate user and return a JWT for authorization.

**Request Body**
```
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

**Responses**
- `200 OK`: Returns the JWT.
- `401 Unauthorized`: Invalid credentials.

## Users

### GET /users
Retrieve a list of users.

**Responses**
- `200 OK`: Returns a list of user objects.

### POST /users
Create a new user.

**Request Body**
```
{
  "name": "John Doe",
  "role": "doctor",
  "email": "johndoe@example.com"
}
```

**Responses**
- `201 Created`: User created successfully.
- `400 Bad Request`: Validation errors in input.

## Error Handling
All endpoints return structured error responses with HTTP status codes and error messages to help diagnose issues.

## Security Practices
All sensitive data is encrypted, and endpoints require JWT tokens for access. Ensure tokens are kept secure and refreshed periodically.