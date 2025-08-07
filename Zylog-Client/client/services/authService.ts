import { LoginRequest, LoginResponse, AuthUser } from '@shared/auth';

const API_BASE = "http://localhost:5285";

// Auth storage keys
const AUTH_STORAGE_KEYS = {
  USER: 'auth_user',
  TOKEN: 'auth_token',
  USER_ID: 'auth_user_id',
  USERNAME: 'auth_username',
  FULL_NAME: 'auth_full_name',
  EMAIL: 'auth_email',
  COMPANY_ID: 'auth_company_id',
  ROLE: 'auth_role'
} as const;

export class AuthService {
  // Login method
  static async login(credentials: LoginRequest): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
    try {
      console.log("Attempting login for user:", credentials.username);
      
      const response = await fetch(`${API_BASE}/Account/Login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        console.error(`Login failed with status: ${response.status}`);
        return {
          success: false,
          error: `Login failed with status: ${response.status}`
        };
      }

      const data: LoginResponse = await response.json();
      console.log("Login response:", data);

      if (data.status === 200 && data.Token) {
        const user: AuthUser = {
          id: data.id,
          username: data.Username,
          fullName: data.FullName,
          email: data.Email,
          companyId: data.CompanyId,
          role: data.Role.RoleName,
          token: data.Token
        };

        // Store all fields in localStorage
        this.storeAuthData(data);
        
        console.log("Login successful, user data stored");
        return { success: true, user };
      } else {
        return {
          success: false,
          error: "Invalid login response"
        };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error occurred"
      };
    }
  }

  // Store auth data in localStorage
  static storeAuthData(loginResponse: LoginResponse): void {
    try {
      const user: AuthUser = {
        id: loginResponse.id,
        username: loginResponse.Username,
        fullName: loginResponse.FullName,
        email: loginResponse.Email,
        companyId: loginResponse.CompanyId,
        role: loginResponse.Role.RoleName,
        token: loginResponse.Token
      };

      // Store individual fields
      localStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, loginResponse.Token);
      localStorage.setItem(AUTH_STORAGE_KEYS.USER_ID, loginResponse.id.toString());
      localStorage.setItem(AUTH_STORAGE_KEYS.USERNAME, loginResponse.Username);
      localStorage.setItem(AUTH_STORAGE_KEYS.FULL_NAME, loginResponse.FullName);
      localStorage.setItem(AUTH_STORAGE_KEYS.EMAIL, loginResponse.Email);
      localStorage.setItem(AUTH_STORAGE_KEYS.COMPANY_ID, loginResponse.CompanyId.toString());
      localStorage.setItem(AUTH_STORAGE_KEYS.ROLE, loginResponse.Role.RoleName);
      
      // Store complete user object
      localStorage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(user));
      
      console.log("Auth data stored in localStorage");
    } catch (error) {
      console.error("Error storing auth data:", error);
    }
  }

  // Get stored token
  static getToken(): string | null {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
    } catch (error) {
      console.error("Error getting token:", error);
      return null;
    }
  }

  // Get stored user data
  static getStoredUser(): AuthUser | null {
    try {
      const userStr = localStorage.getItem(AUTH_STORAGE_KEYS.USER);
      if (userStr) {
        return JSON.parse(userStr);
      }
      
      // Fallback: construct user from individual fields
      const token = localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
      const userId = localStorage.getItem(AUTH_STORAGE_KEYS.USER_ID);
      const username = localStorage.getItem(AUTH_STORAGE_KEYS.USERNAME);
      const fullName = localStorage.getItem(AUTH_STORAGE_KEYS.FULL_NAME);
      const email = localStorage.getItem(AUTH_STORAGE_KEYS.EMAIL);
      const companyId = localStorage.getItem(AUTH_STORAGE_KEYS.COMPANY_ID);
      const role = localStorage.getItem(AUTH_STORAGE_KEYS.ROLE);

      if (token && userId && username && fullName && email && companyId && role) {
        return {
          id: parseInt(userId),
          username,
          fullName,
          email,
          companyId: parseInt(companyId),
          role,
          token
        };
      }

      return null;
    } catch (error) {
      console.error("Error getting stored user:", error);
      return null;
    }
  }

  // Check if user is authenticated
  static isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token;
  }

  // Logout method
  static logout(): void {
    try {
      // Clear all auth data from localStorage
      Object.values(AUTH_STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      console.log("User logged out, auth data cleared");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  }

  // Get auth headers for API calls
  static getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  // Enhanced fetch with automatic token injection
  static async authenticatedFetch(url: string, options: RequestInit = {}): Promise<Response> {
    const headers = {
      ...this.getAuthHeaders(),
      ...options.headers,
    };

    const config: RequestInit = {
      ...options,
      headers,
    };

    console.log("Making authenticated request to:", url);
    
    const response = await fetch(url, config);

    // Handle unauthorized responses
    if (response.status === 401) {
      console.warn("Unauthorized response, clearing auth data");
      this.logout();
      // Redirect to login page
      window.location.href = '/login';
    }

    return response;
  }
}

// Create a global fetch interceptor
export const createAuthenticatedFetch = () => {
  return (url: string, options: RequestInit = {}) => {
    return AuthService.authenticatedFetch(url, options);
  };
};

export const authFetch = createAuthenticatedFetch();
