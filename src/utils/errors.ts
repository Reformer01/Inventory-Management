import { AxiosError } from 'axios';
import { logger } from './logger';

export class APIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public code?: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export function handleAPIError(error: unknown): APIError {
  if (error instanceof APIError) {
    return error;
  }

  if (error instanceof AxiosError) {
    const statusCode = error.response?.status;
    const message = error.response?.data?.message || error.message;
    const code = error.response?.data?.code;
    const details = error.response?.data;

    const apiError = new APIError(message, statusCode, code, details);

    // Log the error with context
    logger.error('API request failed', {
      url: error.config?.url,
      method: error.config?.method,
      statusCode,
      errorCode: code,
      errorMessage: message,
      details,
    });

    return apiError;
  }

  // Handle unknown errors
  const message = error instanceof Error ? error.message : 'An unknown error occurred';
  logger.error('Unexpected error', { error });
  return new APIError(message);
}

export function isAPIError(error: unknown): error is APIError {
  return error instanceof APIError;
}

// Custom error classes for specific scenarios
export class ValidationError extends APIError {
  constructor(message: string, public errors: Record<string, string[]>) {
    super(message, 400, 'VALIDATION_ERROR', errors);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends APIError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'AUTHENTICATION_ERROR');
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends APIError {
  constructor(message = 'Not authorized') {
    super(message, 403, 'AUTHORIZATION_ERROR');
    this.name = 'AuthorizationError';
  }
}

export class NotFoundError extends APIError {
  constructor(message = 'Resource not found') {
    super(message, 404, 'NOT_FOUND_ERROR');
    this.name = 'NotFoundError';
  }
}