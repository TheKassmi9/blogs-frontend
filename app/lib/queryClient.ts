/**
 * React Query Client Configuration
 * 
 * WHY REACT QUERY:
 * - Automatic caching and background refetching
 * - Deduplication of requests
 * - Optimistic updates
 * - Automatic garbage collection
 * - Loading and error states out of the box
 * - Separates server state from client state
 * 
 * CONFIGURATION RATIONALE:
 * - 5 minute stale time: data is fresh for 5 mins before refetch
 * - 10 minute cache time: data stays in cache for 10 mins after last use
 * - No retry on error: fail fast for better UX
 * - Refetch on window focus: keeps data fresh when user returns
 */

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is considered fresh for 5 minutes
      staleTime: 5 * 60 * 1000,
      
      // Cache data for 10 minutes
      gcTime: 10 * 60 * 1000,
      
      // Refetch when window regains focus
      refetchOnWindowFocus: true,
      
      // Don't refetch on mount if data is fresh
      refetchOnMount: false,
      
      // Don't retry failed requests (fail fast)
      retry: false,
      
      // Show error in UI immediately
      throwOnError: false,
    },
    mutations: {
      // Don't retry mutations
      retry: false,
      
      // Throw errors for mutations (can be caught in components)
      throwOnError: false,
    },
  },
});

/**
 * Query Keys Factory
 * Centralized query keys for better maintainability and type safety
 */
export const queryKeys = {
  // Auth
  auth: {
    me: ['auth', 'me'] as const,
  },
  
  // User Profile
  user: {
    profile: ['user', 'profile'] as const,
    publicProfile: (userId: string) => ['user', 'public-profile', userId] as const,
    publicProfiles: (params?: Record<string, unknown>) =>
      ['user', 'public-profiles', params] as const,
  },
  
  // Blog Posts
  blog: {
    posts: (params?: Record<string, unknown>) => ['blog', 'posts', params] as const,
    post: (postId: string) => ['blog', 'post', postId] as const,
    myPosts: (params?: Record<string, unknown>) => ['blog', 'my-posts', params] as const,
    comments: (postId: string) => ['blog', 'comments', postId] as const,
  },
} as const;
