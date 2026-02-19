/**
 * Authentication Global State Store
 * 
 * WHY ZUSTAND:
 * - Lightweight and performant
 * - No provider hell
 * - Simple API for global state
 * - Perfect for auth state that needs to be accessed anywhere
 * 
 * SECURITY DESIGN:
 * - Access token stored in memory (not localStorage)
 * - Refresh token is HttpOnly cookie (handled by browser automatically)
 * - State is cleared on logout
 * - State is lost on page refresh (by design for security)
 */

import { create } from 'zustand';
import { User } from '../types/auth.types';

interface AuthState {
  // State
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (user: User, accessToken: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  setAccessToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  // Initial state
  user: null,
  accessToken: null,
  isAuthenticated: false,
  
  // Login action - sets user and token
  login: (user, accessToken) =>
    set({
      user,
      accessToken,
      isAuthenticated: true,
    }),
  
  // Logout action - clears all auth state
  logout: () =>
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
    }),
  
  // Update user data (e.g., after profile update)
  setUser: (user) =>
    set({ user }),
  
  // Update access token (e.g., after refresh)
  setAccessToken: (accessToken) =>
    set({ accessToken }),
}));
