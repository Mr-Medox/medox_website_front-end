import { apiClient } from './api';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'super_admin';
  avatar?: string;
  last_login?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export class AuthService {
  private static instance: AuthService;
  private user: User | null = null;
  private token: string | null = null;

  private constructor() {
    this.loadFromStorage();
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  // Login
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse['data']>('/v1/admin/login', credentials);
      
      if (response.success) {
        this.user = response.data.user;
        this.token = response.data.token;
        this.saveToStorage();
        apiClient.setToken(this.token);
      }

      return {
        success: response.success,
        message: response.message || 'Login successful',
        data: response.data,
      };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Login failed');
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      if (this.token) {
        await apiClient.post('/v1/admin/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.user = null;
      this.token = null;
      this.clearStorage();
      apiClient.removeToken();
    }
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.user;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.token && !!this.user;
  }

  // Check if user is admin
  isAdmin(): boolean {
    return this.isAuthenticated() && this.user?.role === 'admin';
  }

  // Check if user is super admin
  isSuperAdmin(): boolean {
    return this.isAuthenticated() && this.user?.role === 'super_admin';
  }

  // Get token
  getToken(): string | null {
    return this.token;
  }

  // Refresh user data
  async refreshUser(): Promise<User | null> {
    try {
      const response = await apiClient.get<{ user: User }>('/v1/admin/profile');
      
      if (response.success) {
        this.user = response.data.user;
        this.saveToStorage();
        return this.user;
      }
      
      return null;
    } catch (error) {
      console.error('Failed to refresh user data:', error);
      return null;
    }
  }

  // Private methods
  private loadFromStorage(): void {
    if (typeof window === 'undefined') return;

    try {
      const storedUser = localStorage.getItem('admin_user');
      const storedToken = localStorage.getItem('admin_token');

      if (storedUser && storedToken) {
        this.user = JSON.parse(storedUser);
        this.token = storedToken;
        apiClient.setToken(this.token);
      }
    } catch (error) {
      console.error('Failed to load auth data from storage:', error);
      this.clearStorage();
    }
  }

  private saveToStorage(): void {
    if (typeof window === 'undefined') return;

    try {
      if (this.user) {
        localStorage.setItem('admin_user', JSON.stringify(this.user));
      }
      if (this.token) {
        localStorage.setItem('admin_token', this.token);
      }
    } catch (error) {
      console.error('Failed to save auth data to storage:', error);
    }
  }

  private clearStorage(): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.removeItem('admin_user');
      localStorage.removeItem('admin_token');
    } catch (error) {
      console.error('Failed to clear auth data from storage:', error);
    }
  }
}

export const authService = AuthService.getInstance();
export default authService;
