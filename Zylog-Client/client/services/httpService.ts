import { AuthService } from './authService';

/**
 * HTTP Service wrapper that automatically adds authentication headers
 * and handles common HTTP operations
 */
export class HttpService {
  public static baseURL = "http://localhost:5285/api";
  public static baseURL1 = "http://localhost:5285/";

  /**
   * Generic fetch wrapper with automatic authentication
   */
  private static async request(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<Response> {
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        ...AuthService.getAuthHeaders(),
        ...options.headers,
      },
    };

    console.log(`Making ${config.method || 'GET'} request to:`, url);
    
    const response = await fetch(url, config);

    // Handle unauthorized responses globally
    if (response.status === 401) {
      console.warn("Unauthorized response, redirecting to login");
      AuthService.logout();
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }

    return response;
  }

  /**
   * Generic fetch wrapper with automatic authentication
   */
  private static async request1(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<Response> {
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseURL1}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        ...AuthService.getAuthHeaders(),
        ...options.headers,
      },
    };

    console.log(`Making ${config.method || 'GET'} request to:`, url);
    
    const response = await fetch(url, config);

    // Handle unauthorized responses globally
    if (response.status === 401) {
      console.warn("Unauthorized response, redirecting to login");
      AuthService.logout();
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }

    return response;
  }

  /**
   * GET request
   */
  static async get(endpoint: string, options: RequestInit = {}): Promise<Response> {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  /**
   * GET request
   */
  static async get1(endpoint: string, options: RequestInit = {}): Promise<Response> {
    return this.request1(endpoint, { ...options, method: 'GET' });
  }

  /**
   * POST request
   */
  static async post(endpoint: string, data?: any, options: RequestInit = {}): Promise<Response> {
    const config: RequestInit = {
      ...options,
      method: 'POST',
    };

    if (data) {
      if (data instanceof FormData) {
        // For FormData, don't set Content-Type (browser will set it with boundary)
        config.body = data;
        // Remove Content-Type from headers if it exists
        if (config.headers) {
          const headers = { ...config.headers };
          delete (headers as any)['Content-Type'];
          delete (headers as any)['content-type'];
          config.headers = headers;
        }
      } else {
        // For JSON data
        config.body = JSON.stringify(data);
      }
    }

    return this.request(endpoint, config);
  }

  /**
   * POST request
   */
  static async post1(endpoint: string, data?: any, options: RequestInit = {}): Promise<Response> {
    const config: RequestInit = {
      ...options,
      method: 'POST',
    };

    if (data) {
      if (data instanceof FormData) {
        // For FormData, don't set Content-Type (browser will set it with boundary)
        config.body = data;
        // Remove Content-Type from headers if it exists
        if (config.headers) {
          const headers = { ...config.headers };
          delete (headers as any)['Content-Type'];
          delete (headers as any)['content-type'];
          config.headers = headers;
        }
      } else {
        // For JSON data
        config.body = JSON.stringify(data);
      }
    }

    return this.request1(endpoint, config);
  }

  /**
   * PUT request
   */
  static async put(endpoint: string, data?: any, options: RequestInit = {}): Promise<Response> {
    const config: RequestInit = {
      ...options,
      method: 'PUT',
    };

    if (data) {
      config.body = JSON.stringify(data);
    }

    return this.request(endpoint, config);
  }

  /**
   * DELETE request
   */
  static async delete(endpoint: string, options: RequestInit = {}): Promise<Response> {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }

  /**
   * Helper method to handle JSON responses with error checking
   */
  static async handleJsonResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      let errorMessage = `Request failed with status: ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch {
        // Use default error message if JSON parsing fails
      }
      throw new Error(errorMessage);
    }

    return response.json();
  }

  /**
   * Helper method to handle blob responses (for file downloads)
   */
  static async handleBlobResponse(response: Response): Promise<Blob> {
    if (!response.ok) {
      throw new Error(`Request failed with status: ${response.status}`);
    }

    return response.blob();
  }
}

// Export default instance
export default HttpService;
