// UI State
export interface UIState {
  theme: 'light' | 'dark';
  isLoading: boolean;
  cachedData: Record<string, any>;
  cacheTimestamps: Record<string, Date>;
  errorState: any | null;
  userPreferences: Record<string, any>;
}

// Service Response
export interface ServiceResponse<T = any> {
  data: T | null;
  success: boolean;
  message: string | null;
  error?: {
    code: string;
    details: string;
  };
  timestamp: Date;
  requestId: string;
}

// User Session
export interface UserSession {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  permissions: string[];
  createdAt: Date;
  lastActiveAt: Date;
}

// API Configuration
export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  headers?: Record<string, string>;
}

// Theme Context
export interface ThemeContextType {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
}

// Form Validation
export interface ValidationError {
  field: string;
  message: string;
}

// Resource Types
export interface Resource {
  id: string;
  [key: string]: any; // Allow for flexible resource properties
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
  };
}

// Component Props
export interface WithChildren {
  children: React.ReactNode;
}

export interface WithClassName {
  className?: string;
}

// Event Handlers
export type EventHandler<T = HTMLElement> = (event: React.SyntheticEvent<T>) => void;

// API Methods
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

// Loading States
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Error Boundaries
export interface ErrorInfo {
  componentStack: string;
  error: Error;
}

// Configuration
export interface AppConfig {
  apiUrl: string;
  wsUrl: string;
  appName: string;
  version: string;
}

// User Preferences
export interface UserPreferences {
  theme: 'light' | 'dark';
  notifications: boolean;
  language: string;
}