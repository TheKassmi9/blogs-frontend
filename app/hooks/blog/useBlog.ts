/**
 * Blog Hooks
 */

import { useMutation, useQuery } from '@tanstack/react-query';
import * as blogApi from '../../api/blog.api';
import { queryClient, queryKeys } from '../../lib/queryClient';
import {
  CreatePostRequest,
  UpdatePostRequest,
  PostsQueryParams,
  CreateCommentRequest,
} from '../../types/blog.types';
import { getErrorMessage } from '../../lib/axios';
import { useRouter } from 'next/navigation';

/**
 * Get Posts Hook (with pagination)
 */
export const usePosts = (params?: PostsQueryParams) => {
  return useQuery({
    queryKey: queryKeys.blog.posts(params),
    queryFn: () => blogApi.getPosts(params),
  });
};

/**
 * Get Single Post Hook
 */
export const usePost = (postId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.blog.post(postId),
    queryFn: () => blogApi.getPost(postId),
    enabled: enabled && !!postId,
  });
};

/**
 * Get My Posts Hook
 */
export const useMyPosts = (params?: PostsQueryParams) => {
  return useQuery({
    queryKey: queryKeys.blog.myPosts(params),
    queryFn: () => blogApi.getMyPosts(params),
  });
};

/**
 * Create Post Hook
 */
export const useCreatePost = () => {
  const router=useRouter();
  
  return useMutation({
    mutationFn: (data: CreatePostRequest) => blogApi.createPost(data),
    onSuccess: (data) => {
      // Invalidate posts list
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.posts() });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.myPosts() });
      
      // Navigate to the new post
      router.push(`/blog/${data.id}`);
    },
    onError: (error) => {
      console.error('Create post failed:', getErrorMessage(error));
    },
  });
};

/**
 * Update Post Hook
 */
export const useUpdatePost = (postId: string) => {
  return useMutation({
    mutationFn: (data: UpdatePostRequest) => blogApi.updatePost(postId, data),
    onSuccess: () => {
      // Invalidate specific post and lists
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.post(postId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.posts() });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.myPosts() });
    },
    onError: (error) => {
      console.error('Update post failed:', getErrorMessage(error));
    },
  });
};

/**
 * Delete Post Hook
 */
export const useDeletePost = () => {
  const router=useRouter() ;
  return useMutation({
    mutationFn: (postId: string) => blogApi.deletePost(postId),
    onSuccess: () => {
      // Invalidate posts lists
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.posts() });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.myPosts() });
      
      // Navigate to posts list
      router.push('/blog/blog-list');
    },
    onError: (error) => {
      console.error('Delete post failed:', getErrorMessage(error));
    },
  });
};

/**
 * Like Post Hook
 */
export const useLikePost = (postId: string) => {
  return useMutation({
    mutationFn: () => blogApi.likePost(postId),
    onSuccess: () => {
      // Invalidate post to refetch with updated like status
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.post(postId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.posts() });
    },
    onError: (error) => {
      console.error('Like post failed:', getErrorMessage(error));
    },
  });
};

/**
 * Unlike Post Hook
 */
export const useUnlikePost = (postId: string) => {
  return useMutation({
    mutationFn: () => blogApi.unlikePost(postId),
    onSuccess: () => {
      // Invalidate post to refetch with updated like status
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.post(postId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.posts() });
    },
    onError: (error) => {
      console.error('Unlike post failed:', getErrorMessage(error));
    },
  });
};

/**
 * Get Comments Hook
 */
export const useComments = (postId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.blog.comments(postId),
    queryFn: () => blogApi.getComments(postId),
    enabled: enabled && !!postId,
  });
};

/**
 * Create Comment Hook
 */
export const useCreateComment = (postId: string) => {
  return useMutation({
    mutationFn: (data: CreateCommentRequest) => blogApi.createComment(data),
    onSuccess: () => {
      // Invalidate comments and post (to update comments count)
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.comments(postId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.post(postId) });
    },
    onError: (error) => {
      console.error('Create comment failed:', getErrorMessage(error));
    },
  });
};

/**
 * Delete Comment Hook
 */
export const useDeleteComment = (postId: string) => {
  return useMutation({
    mutationFn: (commentId: string) => blogApi.deleteComment(postId, commentId),
    onSuccess: () => {
      // Invalidate comments and post
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.comments(postId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.post(postId) });
    },
    onError: (error) => {
      console.error('Delete comment failed:', getErrorMessage(error));
    },
  });
};
