/**
 * Authentication API Layer
 * 
 * WHY SEPARATE API LAYER:
 * - Single responsibility: only handles HTTP communication
 * - Easy to test and mock
 * - Reusable across different UI components
 * - Changes to API structure don't affect business logic
 * - Clear contracts between frontend and backend
 */

import { apiClient } from '../lib/axios';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '../types/auth.types';
import { ApiResponse } from '../types/api.types';

/**
 * Login user
 */
export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post<ApiResponse<LoginResponse>>(
    '/auth/login',
    data
  );
  return response.data.data;
};

/**
 * Register new user
 */
export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
  const response = await apiClient.post<ApiResponse<RegisterResponse>>(
    '/auth/register',
    data
  );
  return response.data.data;
};

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};

/**
 * Refresh access token
 * Note: Refresh token is sent as HttpOnly cookie automatically
 */
export const refreshToken = async (): Promise<string> => {
  const response = await apiClient.post<ApiResponse<{ accessToken: string }>>(
    '/auth/refresh'
  );
  return response.data.data.accessToken;
};

/**
 * Get current user info
 */
export const getCurrentUser = async () => {
  const response = await apiClient.get('/auth/me');
  return response.data.data;
};
