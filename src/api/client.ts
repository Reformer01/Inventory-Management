import axios, { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { 
  handleAPIError, 
  AuthenticationError, 
  AuthorizationError 
} from '../utils/errors';
import { logger } from '../utils/logger';
import { v4 as uuidv4 } from 'uuid';

// Extend AxiosRequestConfig to include our custom metadata
declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    metadata?: {
      requestId: string;
      startTime: number;
    };
  }
}

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token, request ID, and request logging
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add auth token
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracing
    const requestId = uuidv4();
    config.headers['X-Request-ID'] = requestId;

    // Add start time for timing
    config.metadata = {
      requestId,
      startTime: Date.now(),
    };

    // Log request
    logger.info('API Request', {
      requestId,
      url: config.url,
      method: config.method,
      params: config.params,
    });

    return config;
  },
  (error) => {
    logger.error('Request configuration error', { error });
    return Promise.reject(error);
  }
);

// Handle response logging and errors globally
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const { requestId, startTime } = response.config.metadata || {};
    const duration = startTime ? Date.now() - startTime : undefined;

    // Log successful response with timing
    logger.info('API Response', {
      requestId,
      url: response.config.url,
      method: response.config.method,
      status: response.status,
      duration,
    });

    return response;
  },
  (error) => {
    const { requestId, startTime } = error.config?.metadata || {};
    const duration = startTime ? Date.now() - startTime : undefined;

    // Handle specific error cases
    if (error.response?.status === 401) {
      logger.warn('Authentication failed', { requestId, duration });
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
      throw new AuthenticationError();
    }

    if (error.response?.status === 403) {
      logger.warn('Authorization denied', { requestId, duration });
      throw new AuthorizationError();
    }

    // Handle and log all other errors with request context
    const apiError = handleAPIError(error);
    logger.error('API error', {
      requestId,
      duration,
      error: apiError,
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
    });

    return Promise.reject(apiError);
  }
);