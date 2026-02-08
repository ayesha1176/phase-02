import { apiClient } from './api-client';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}

interface AuthResponse {
  data: {
    userId: string;
    token: string;
    expiresAt: string;
    permissions: string[];
  } | null;
  success: boolean;
  message: string;
  requestId: string;
}

interface UserSession {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  permissions: string[];
  createdAt: Date;
  lastActiveAt: Date;
}

class AuthService {
  private session: UserSession | null = null;
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_ID_KEY = 'user_id';
  private readonly PERMISSIONS_KEY = 'user_permissions';

  constructor() {
    this.loadSession();
  }

  /**
   * Load session from localStorage if it exists and hasn't expired
   */
  private loadSession(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const userId = localStorage.getItem(this.USER_ID_KEY);
    const permissionsStr = localStorage.getItem(this.PERMISSIONS_KEY);

    if (token && userId) {
      // For now, we'll consider the session valid if we have the token
      // In a real implementation, we'd check the expiration
      this.session = {
        id: 'session_' + Date.now(), // Generate a session ID
        userId,
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Default 24 hours from now
        permissions: permissionsStr ? JSON.parse(permissionsStr) : [],
        createdAt: new Date(),
        lastActiveAt: new Date(),
      };
    }
  }

  /**
   * Save session to localStorage
   */
  private saveSession(session: UserSession): void {
    this.session = session;

    localStorage.setItem(this.TOKEN_KEY, session.token);
    localStorage.setItem(this.USER_ID_KEY, session.userId);
    localStorage.setItem(this.PERMISSIONS_KEY, JSON.stringify(session.permissions));
  }

  /**
   * Remove session from localStorage
   */
  private clearSession(): void {
    this.session = null;

    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_ID_KEY);
    localStorage.removeItem(this.PERMISSIONS_KEY);
  }

  /**
   * Login with credentials
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post('/auth/login', credentials);

      if (response.success && response.data) {
        const { userId, token, expiresAt, permissions } = response.data;

        const newSession: UserSession = {
          id: 'session_' + Date.now(),
          userId,
          token,
          expiresAt: new Date(expiresAt),
          permissions: permissions || [],
          createdAt: new Date(),
          lastActiveAt: new Date(),
        };

        this.saveSession(newSession);
      }

      return response;
    } catch (error: any) {
      return {
        data: null,
        success: false,
        message: error.message || 'Login failed',
        requestId: Date.now().toString(),
      };
    }
  }

  /**
   * Register a new user
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post('/auth/register', credentials);

      if (response.success && response.data) {
        const { userId, token, expiresAt, permissions } = response.data;

        const newSession: UserSession = {
          id: 'session_' + Date.now(),
          userId,
          token,
          expiresAt: new Date(expiresAt),
          permissions: permissions || [],
          createdAt: new Date(),
          lastActiveAt: new Date(),
        };

        this.saveSession(newSession);
      }

      return response;
    } catch (error: any) {
      return {
        data: null,
        success: false,
        message: error.message || 'Registration failed',
        requestId: Date.now().toString(),
      };
    }
  }

  /**
   * Logout the current user
   */
  async logout(): Promise<AuthResponse> {
    try {
      // First try to notify the server about the logout
      const response = await apiClient.post('/auth/logout');

      // Regardless of server response, clear the local session
      this.clearSession();

      return {
        data: null,
        success: true,
        message: 'Successfully logged out',
        requestId: Date.now().toString(),
      };
    } catch (error: any) {
      // Even if server logout fails, clear local session
      this.clearSession();

      return {
        data: null,
        success: true,
        message: 'Logged out locally (server logout may have failed)',
        requestId: Date.now().toString(),
      };
    }
  }

  /**
   * Refresh the authentication token
   */
  async refresh(): Promise<AuthResponse> {
    try {
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiClient.post('/auth/refresh', { refreshToken });

      if (response.success && response.data?.token) {
        // Update the stored token
        localStorage.setItem(this.TOKEN_KEY, response.data.token);

        // Update session if it exists
        if (this.session) {
          this.session.token = response.data.token;
          this.session.expiresAt = new Date(response.data.expiresAt);
          this.session.lastActiveAt = new Date();
        }
      }

      return response;
    } catch (error: any) {
      return {
        data: null,
        success: false,
        message: error.message || 'Failed to refresh token',
        requestId: Date.now().toString(),
      };
    }
  }

  /**
   * Get current session
   */
  getSession(): UserSession | null {
    // Check if session has expired
    if (this.session && new Date() > this.session.expiresAt) {
      this.clearSession();
      return null;
    }

    return this.session;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const session = this.getSession();
    return !!session && session.token.length > 0;
  }

  /**
   * Get current user's permissions
   */
  getUserPermissions(): string[] {
    const session = this.getSession();
    return session ? session.permissions : [];
  }

  /**
   * Check if user has specific permission
   */
  hasPermission(permission: string): boolean {
    return this.getUserPermissions().includes(permission);
  }
}

export const authService = new AuthService();
export type { LoginCredentials, RegisterCredentials, AuthResponse, UserSession };