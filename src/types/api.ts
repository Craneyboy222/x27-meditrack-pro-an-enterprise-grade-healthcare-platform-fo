/* API types */

/**
 * Interface representing a paginated response from the API.
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Interface for API error response.
 */
export interface APIError {
  message: string;
  statusCode: number;
}

/**
 * Interface for API request options.
 */
export interface APIRequestOptions {
  headers?: Record<string, string>;
  params?: URLSearchParams;
  body?: string;
}