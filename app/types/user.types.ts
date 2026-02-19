/**
 * User Profile Domain Types
 * Defines all types related to user profiles
 */

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  bio?: string;
  avatarUrl?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  bio?: string;
  avatarUrl?: string;
}

export interface ToggleVisibilityRequest {
  isPublic: boolean;
}

export interface PublicProfile {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  bio?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface SearchProfilesParams {
  query?: string;
  page?: number;
  limit?: number;
}

export interface ProfilesResponse {
  profiles: PublicProfile[];
  total: number;
  page: number;
  limit: number;
}
