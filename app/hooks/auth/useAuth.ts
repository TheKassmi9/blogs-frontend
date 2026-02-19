/**
 * Authentication Hooks
 * 
 * WHY CUSTOM HOOKS:
 * - Encapsulate business logic outside components
 * - Reusable across multiple components
 * - Easy to test independently
 * - Clean component code (only UI logic)
 * - Consistent error handling
 */

import { useMutation, useQuery } from '@tanstack/react-query';
import * as authApi from '../../api/auth.api';
import { useAuthStore } from '../../store/authStore';
import { queryClient, queryKeys } from '../../lib/queryClient';
import { LoginRequest, RegisterRequest } from '../../types/auth.types';
import { getErrorMessage } from '../../lib/axios';
import { useNavigate } from 'react-router';
import { useRouter } from 'next/navigation';

/**
 * Login Hook
 * Handles login mutation and updates global auth state
 */
export const useLogin = () => {
  const router=useRouter();
  const login = useAuthStore((state) => state.login);
  
  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (data) => {
      // Update global auth state
      login(data.user, data.accessToken);
      
      // Invalidate all queries to refetch with new auth
      queryClient.invalidateQueries();
      
      // Navigate to home
      router.push('/');
    },
    onError: (error) => {
      console.error('Login failed:', getErrorMessage(error));
    },
  });
};

/**
 * Register Hook
 * Handles registration mutation and updates global auth state
 */
export const useRegister = () => {
  const router=useRouter();
  const login = useAuthStore((state) => state.login);
  
  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: (data) => {
      // Update global auth state
      login(data.user, data.accessToken);
      
      // Invalidate all queries
      queryClient.invalidateQueries();
      
      // Navigate to home
      router.push('/');
    },
    onError: (error) => {
      console.error('Registration failed:', getErrorMessage(error));
    },
  });
};

/**
 * Logout Hook
 * Handles logout mutation and clears global auth state
 */
export const useLogout = () => {
  const router=useRouter();
  const logout = useAuthStore((state) => state.logout);
  
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      // Clear global auth state
      logout();
      
      // Clear all cached queries
      queryClient.clear();
      
      // Navigate to login
      router.push('/auth/login');
    },
    onError: (error) => {
      // Even if API call fails, clear local state
      logout();
      queryClient.clear();
      router.push('/auth/login');
      
      console.error('Logout error:', getErrorMessage(error));
    },
  });
};

/**
 * Get Current User Hook
 * Fetches current user data (useful for syncing state after refresh)
 */
export const useCurrentUser = (enabled = true) => {
  const setUser = useAuthStore((state) => state.setUser);
  
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authApi.getCurrentUser,
    enabled,
    onSuccess: (data) => {
      setUser(data);
    },
  });
};
