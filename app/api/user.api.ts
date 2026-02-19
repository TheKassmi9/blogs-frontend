/**
 * User Profile API Layer
 */

import { apiClient } from '../lib/axios';
import {
  UserProfile,
  UpdateProfileRequest,
  ToggleVisibilityRequest,
  PublicProfile,
  SearchProfilesParams,
  ProfilesResponse,
} from '../types/user.types';
import { ApiResponse } from '../types/api.types';

/**
 * Get current user's profile
 */
export const getMyProfile = async (): Promise<UserProfile> => {
  const response = await apiClient.get<ApiResponse<UserProfile>>('/user/profile');
  return response.data.data;
};

/**
 * Update current user's profile
 */
export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<UserProfile> => {
  const response = await apiClient.put<ApiResponse<UserProfile>>(
    '/user/profile',
    data
  );
  return response.data.data;
};

/**
 * Toggle profile visibility (public/private)
 */
export const toggleVisibility = async (
  data: ToggleVisibilityRequest
): Promise<UserProfile> => {
  const response = await apiClient.patch<ApiResponse<UserProfile>>(
    '/user/profile/visibility',
    data
  );
  return response.data.data;
};

/**
 * Delete user account
 */
export const deleteAccount = async (): Promise<void> => {
  await apiClient.delete('/user/profile');
};

/**
 * Get public profile by user ID
 */
export const getPublicProfile = async (userId: string): Promise<PublicProfile> => {
  const response = await apiClient.get<ApiResponse<PublicProfile>>(
    `/user/profile/${userId}/public`
  );
  return response.data.data;
};

/**
 * Search public profiles
 */
export const searchProfiles = async (
  params: SearchProfilesParams
): Promise<ProfilesResponse> => {
  const response = await apiClient.get<ApiResponse<ProfilesResponse>>(
    '/user/profiles',
    { params }
  );
  return response.data.data;
};
