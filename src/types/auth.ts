/* Authentication types */

/**
 * Interface representing a JWT payload.
 */
export interface JWTPayload {
  userId: string;
  role: UserRole;
  iat: number;
  exp: number;
}

/**
 * Interface for login credentials.
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Interface for authentication response.
 */
export interface AuthResponse {
  token: string;
  user: User;
}