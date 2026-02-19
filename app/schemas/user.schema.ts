/**
 * User Profile Validation Schemas
 */

import { z } from 'zod';

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name must be less than 50 characters'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name must be less than 50 characters'),
  bio: z
    .string()
    .max(500, 'Bio must be less than 500 characters')
    .optional()
    .or(z.literal('')),
  avatarUrl: z
    .string()
    .url('Invalid URL')
    .optional()
    .or(z.literal('')),
});

export const searchProfilesSchema = z.object({
  query: z.string().optional(),
});

// Type inference
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
export type SearchProfilesFormData = z.infer<typeof searchProfilesSchema>;
