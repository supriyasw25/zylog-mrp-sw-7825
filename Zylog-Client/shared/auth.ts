export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  status: number;
  Username: string;
  FullName: string;
  Token: string;
  Email: string;
  id: number;
  CompanyId: number;
  Role: {
    RoleName: string;
  };
}

export interface AuthUser {
  id: number;
  username: string;
  fullName: string;
  email: string;
  companyId: number;
  role: string;
  token: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
