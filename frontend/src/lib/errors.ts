// Base error class for the application
export class AppError extends Error {
  public readonly code: string;
  public readonly details?: any;
  public readonly status?: number;
  public readonly requestId?: string;

  constructor(message: string, code: string = 'APP_ERROR', options?: {
    details?: any;
    status?: number;
    requestId?: string;
  }) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = options?.details;
    this.status = options?.status;
    this.requestId = options?.requestId;

    // Set prototype explicitly for proper instanceof checks
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

// Authentication errors
export class AuthError extends AppError {
  constructor(message: string = 'Authentication error', options?: {
    details?: any;
    status?: number;
    requestId?: string;
  }) {
    super(message, 'AUTH_ERROR', {
      ...options,
      status: options?.status || 401,
    });
    this.name = 'AuthError';
    Object.setPrototypeOf(this, AuthError.prototype);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized access', options?: {
    details?: any;
    requestId?: string;
  }) {
    super(message, 'UNAUTHORIZED', {
      ...options,
      status: 401,
    });
    this.name = 'UnauthorizedError';
    Object.setPrototypeOf(this, UnauthorizedError.prototype);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden access', options?: {
    details?: any;
    requestId?: string;
  }) {
    super(message, 'FORBIDDEN', {
      ...options,
      status: 403,
    });
    this.name = 'ForbiddenError';
    Object.setPrototypeOf(this, ForbiddenError.prototype);
  }
}

// API errors
export class ApiError extends AppError {
  constructor(message: string, status: number, code: string = 'API_ERROR', options?: {
    details?: any;
    requestId?: string;
  }) {
    super(message, code, {
      ...options,
      status,
    });
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export class NetworkError extends AppError {
  constructor(message: string = 'Network error', options?: {
    details?: any;
    requestId?: string;
  }) {
    super(message, 'NETWORK_ERROR', {
      ...options,
      status: undefined,
    });
    this.name = 'NetworkError';
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}

// Validation errors
export class ValidationError extends AppError {
  public readonly fieldErrors: { [field: string]: string[] };

  constructor(fieldErrors: { [field: string]: string[] }, message: string = 'Validation failed') {
    super(message, 'VALIDATION_ERROR');
    this.fieldErrors = fieldErrors;
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

// Resource errors
export class NotFoundError extends AppError {
  constructor(resource: string, id?: string, options?: {
    details?: any;
    requestId?: string;
  }) {
    const message = id ? `Resource ${resource} with id ${id} not found` : `Resource ${resource} not found`;
    super(message, 'NOT_FOUND', {
      ...options,
      status: 404,
    });
    this.name = 'NotFoundError';
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

export class ConflictError extends AppError {
  constructor(message: string = 'Resource conflict', options?: {
    details?: any;
    requestId?: string;
  }) {
    super(message, 'CONFLICT', {
      ...options,
      status: 409,
    });
    this.name = 'ConflictError';
    Object.setPrototypeOf(this, ConflictError.prototype);
  }
}

// Server errors
export class ServerError extends AppError {
  constructor(message: string = 'Server error', options?: {
    details?: any;
    requestId?: string;
  }) {
    super(message, 'SERVER_ERROR', {
      ...options,
      status: 500,
    });
    this.name = 'ServerError';
    Object.setPrototypeOf(this, ServerError.prototype);
  }
}

// Utility functions for error handling
export const handleApiError = (error: any): AppError => {
  if (error instanceof AppError) {
    return error;
  }

  // Handle axios errors
  if (error.isAxiosError) {
    const { response, request, message } = error;

    if (response) {
      // Server responded with error status
      const { status, data } = response;

      switch (status) {
        case 400:
          return new ValidationError(data?.fields || {}, data?.message || 'Bad request');
        case 401:
          return new UnauthorizedError(data?.message || 'Unauthorized');
        case 403:
          return new ForbiddenError(data?.message || 'Forbidden');
        case 404:
          return new NotFoundError(data?.message || 'Not found');
        case 409:
          return new ConflictError(data?.message || 'Conflict');
        case 500:
          return new ServerError(data?.message || 'Internal server error');
        default:
          return new ApiError(data?.message || message, status, `HTTP_${status}`);
      }
    } else if (request) {
      // Request made but no response received
      return new NetworkError('Network error: No response received');
    } else {
      // Something else happened
      return new AppError(message, 'REQUEST_ERROR');
    }
  }

  // Generic error
  return new AppError(error.message || 'Unknown error occurred');
};

// Error logger function
export const logError = (error: AppError, context?: string): void => {
  console.group(`[ERROR] ${context || 'App'}`);
  console.error('Message:', error.message);
  console.error('Code:', error.code);
  console.error('Status:', error.status);
  console.error('Details:', error.details);
  console.error('Stack:', error.stack);
  console.groupEnd();
};

// Error boundary error info interface
export interface ErrorInfo {
  componentStack: string;
  error: Error;
}