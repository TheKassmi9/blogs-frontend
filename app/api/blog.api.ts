/**
 * Blog API Layer
 */

import { apiClient } from '../lib/axios';
import {
  BlogPost,
  CreatePostRequest,
  UpdatePostRequest,
  PostsResponse,
  PostsQueryParams,
  Comment,
  CreateCommentRequest,
  CommentsResponse,
  LikeResponse,
} from '../types/blog.types';
import { ApiResponse } from '../types/api.types';

/**
 * Get all public posts with pagination
 */
export const getPosts = async (params?: PostsQueryParams): Promise<PostsResponse> => {
  const response = await apiClient.get<ApiResponse<PostsResponse>>('/blog/posts', {
    params,
  });
  return response.data.data;
};

/**
 * Get single post by ID
 */
export const getPost = async (postId: string): Promise<BlogPost> => {
  const response = await apiClient.get<ApiResponse<BlogPost>>(`/blog/posts/${postId}`);
  return response.data.data;
};

/**
 * Get current user's posts
 */
export const getMyPosts = async (params?: PostsQueryParams): Promise<PostsResponse> => {
  const response = await apiClient.get<ApiResponse<PostsResponse>>('/blog/my-posts', {
    params,
  });
  return response.data.data;
};

/**
 * Create new post
 */
export const createPost = async (data: CreatePostRequest): Promise<BlogPost> => {
  const response = await apiClient.post<ApiResponse<BlogPost>>('/blog/posts', data);
  return response.data.data;
};

/**
 * Update existing post
 */
export const updatePost = async (
  postId: string,
  data: UpdatePostRequest
): Promise<BlogPost> => {
  const response = await apiClient.put<ApiResponse<BlogPost>>(
    `/blog/posts/${postId}`,
    data
  );
  return response.data.data;
};

/**
 * Delete post
 */
export const deletePost = async (postId: string): Promise<void> => {
  await apiClient.delete(`/blog/posts/${postId}`);
};

/**
 * Like a post
 */
export const likePost = async (postId: string): Promise<LikeResponse> => {
  const response = await apiClient.post<ApiResponse<LikeResponse>>(
    `/blog/posts/${postId}/like`
  );
  return response.data.data;
};

/**
 * Unlike a post
 */
export const unlikePost = async (postId: string): Promise<LikeResponse> => {
  const response = await apiClient.delete<ApiResponse<LikeResponse>>(
    `/blog/posts/${postId}/like`
  );
  return response.data.data;
};

/**
 * Get comments for a post
 */
export const getComments = async (postId: string): Promise<CommentsResponse> => {
  const response = await apiClient.get<ApiResponse<CommentsResponse>>(
    `/blog/posts/${postId}/comments`
  );
  return response.data.data;
};

/**
 * Create comment on a post
 */
export const createComment = async (
  data: CreateCommentRequest
): Promise<Comment> => {
  const response = await apiClient.post<ApiResponse<Comment>>(
    `/blog/posts/${data.postId}/comments`,
    { content: data.content }
  );
  return response.data.data;
};

/**
 * Delete comment
 */
export const deleteComment = async (
  postId: string,
  commentId: string
): Promise<void> => {
  await apiClient.delete(`/blog/posts/${postId}/comments/${commentId}`);
};
