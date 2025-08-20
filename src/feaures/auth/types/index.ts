import type { LoginCredentials, User } from "../../../shared/types";

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface AuthFormData extends LoginCredentials {
  confirmPassword?: string;
}

export type { User, LoginCredentials };