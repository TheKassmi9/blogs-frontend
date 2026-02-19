/**
 * User Profile Hooks
 */

import { useMutation, useQuery } from '@tanstack/react-query';
import * as userApi from '../../api/user.api';
import { queryClient, queryKeys } from '../../lib/queryClient';
import {
  UpdateProfileRequest,
  ToggleVisibilityRequest,
  SearchProfilesParams,
} from '../../types/user.types';
import { getErrorMessage } from '../../lib/axios';
import { useAuthStore } from '../../store/authStore';

/**
 * Get My Profile Hook
 */
export const useMyProfile = () => {
  return useQuery({
    queryKey: queryKeys.user.profile,
    queryFn: userApi.getMyProfile,
  });
};

/**
 * Update Profile Hook
 */
export const useUpdateProfile = () => {
  const setUser = useAuthStore((state) => state.setUser);
  
  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => userApi.updateProfile(data),
    onSuccess: (data) => {
      // Update user in auth store
      setUser({
        id: data.id,
        email: data.email,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        createdAt: data.createdAt,
      });
      
      // Invalidate profile query
      queryClient.invalidateQueries({ queryKey: queryKeys.user.profile });
    },
    onError: (error) => {
      console.error('Update profile failed:', getErrorMessage(error));
    },
  });
};

/**
 * Toggle Profile Visibility Hook
 */
export const useToggleVisibility = () => {
  return useMutation({
    mutationFn: (data: ToggleVisibilityRequest) => userApi.toggleVisibility(data),
    onSuccess: () => {
      // Invalidate profile query
      queryClient.invalidateQueries({ queryKey: queryKeys.user.profile });
    },
    onError: (error) => {
      console.error('Toggle visibility failed:', getErrorMessage(error));
    },
  });
};

/**
 * Delete Account Hook
 */
export const useDeleteAccount = () => {
  const logout = useAuthStore((state) => state.logout);
  
  return useMutation({
    mutationFn: userApi.deleteAccount,
    onSuccess: () => {
      // Logout and clear state
      logout();
      queryClient.clear();
      
      // Redirect to login
      window.location.href = '/auth/login';
    },
    onError: (error) => {
      console.error('Delete account failed:', getErrorMessage(error));
    },
  });
};

/**
 * Get Public Profile Hook
 */
export const usePublicProfile = (userId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.user.publicProfile(userId),
    queryFn: () => userApi.getPublicProfile(userId),
    enabled: enabled && !!userId,
  });
};

/**
 * Search Profiles Hook
 */
export const useSearchProfiles = (params?: SearchProfilesParams) => {
  return useQuery({
    queryKey: queryKeys.user.publicProfiles(params),
    queryFn: () => userApi.searchProfiles(params || {}),
  });
};
