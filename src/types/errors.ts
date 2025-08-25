/* Error types */

/**
 * Base class for custom application errors.
 */
export class ApplicationError extends Error {
  public readonly name: string;
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error class for authentication errors.
 */
export class AuthenticationError extends ApplicationError {
  constructor(message: string = 'Authentication failed') {
    super(message, 401);
  }
}

/**
 * Error class for authorization errors.
 */
export class AuthorizationError extends ApplicationError {
  constructor(message: string = 'Access denied') {
    super(message, 403);
  }
}