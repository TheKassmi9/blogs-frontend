/**
 * Blog Domain Types
 * Defines all types related to blog posts, likes, and comments
 */

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  authorId: string;
  author: {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  isPublished: boolean;
  likesCount: number;
  commentsCount: number;
  isLikedByCurrentUser?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostRequest {
  title: string;
  content: string;
  excerpt?: string;
  isPublished: boolean;
}

export interface UpdatePostRequest {
  title?: string;
  content?: string;
  excerpt?: string;
  isPublished?: boolean;
}

export interface PostsResponse {
  posts: BlogPost[];
  total: number;
  page: number;
  limit: number;
}

export interface PostsQueryParams {
  page?: number;
  limit?: number;
  authorId?: string;
  search?: string;
}

export interface Comment {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  author: {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentRequest {
  content: string;
  postId: string;
}

export interface CommentsResponse {
  comments: Comment[];
  total: number;
}

export interface LikeResponse {
  isLiked: boolean;
  likesCount: number;
}
