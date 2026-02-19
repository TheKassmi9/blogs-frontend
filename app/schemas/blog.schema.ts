/**
 * Blog Post Validation Schemas
 */

import { z } from 'zod';

export const createPostSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .min(5, 'Title must be at least 5 characters')
    .max(200, 'Title must be less than 200 characters'),
  excerpt: z
    .string()
    .max(300, 'Excerpt must be less than 300 characters')
    .optional()
    .or(z.literal('')),
  content: z
    .string()
    .min(1, 'Content is required')
    .min(50, 'Content must be at least 50 characters'),
  isPublished: z.boolean().default(false),
});

export const updatePostSchema = z.object({
  title: z
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(200, 'Title must be less than 200 characters')
    .optional(),
  excerpt: z
    .string()
    .max(300, 'Excerpt must be less than 300 characters')
    .optional()
    .or(z.literal('')),
  content: z
    .string()
    .min(50, 'Content must be at least 50 characters')
    .optional(),
  isPublished: z.boolean().optional(),
});

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment cannot be empty')
    .max(1000, 'Comment must be less than 1000 characters'),
});

// Type inference
export type CreatePostFormData = z.infer<typeof createPostSchema>;
export type UpdatePostFormData = z.infer<typeof updatePostSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;
