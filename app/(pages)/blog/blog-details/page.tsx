"use client"
import {
  Container,
  Paper,
  Box,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Divider,
  TextField,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  MoreVert,
  Edit,
  Delete,
} from '@mui/icons-material';
import {
  usePost,
  useLikePost,
  useUnlikePost,
  useDeletePost,
  useComments,
  useCreateComment,
} from '../../../hooks/blog/useBlog';
import { LoadingSpinner } from '@/app/components/common/LoadingSpinner'; 
import { ErrorMessage } from '@/app/components/common/ErrorMessage'; 
import { getErrorMessage } from '../../../lib/axios';
import { useParams, useNavigate } from 'react-router';
import { format } from 'date-fns';
import { useAuthStore } from '../../../store/authStore';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { commentSchema, CommentFormData } from '../../../schemas/blog.schema';
import { useRouter } from 'next/navigation';

const BlogDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const router=useRouter();
  const { user } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  
  const { data: post, isLoading, isError, error } = usePost(id || '', !!id);
  const { data: commentsData } = useComments(id || '', !!id);
  const likePostMutation = useLikePost(id || '');
  const unlikePostMutation = useUnlikePost(id || '');
  const deletePostMutation = useDeletePost();
  const createCommentMutation = useCreateComment(id || '');
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      content: '',
    },
  });
  
  const handleLike = () => {
    if (post?.isLikedByCurrentUser) {
      unlikePostMutation.mutate();
    } else {
      likePostMutation.mutate();
    }
  };
  
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  
  const handleEdit = () => {
    handleMenuClose();
    // Navigate to edit page (not implemented in this demo)
    router.push(`/blog/${id}/edit`);
  };
  
  const handleDelete = () => {
    handleMenuClose();
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePostMutation.mutate(id || '');
    }
  };
  
  const onSubmitComment = (data: CommentFormData) => {
    createCommentMutation.mutate(
      { content: data.content, postId: id || '' },
      {
        onSuccess: () => {
          reset();
        },
      }
    );
  };
  
  if (isLoading) {
    return <LoadingSpinner message="Loading post..." />;
  }
  
  if (isError) {
    return <ErrorMessage message={getErrorMessage(error)} />;
  }
  
  if (!post) {
    return <ErrorMessage message="Post not found" />;
  }
  
  const isAuthor = user?.id === post.authorId;
  
  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 4, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="start" mb={3}>
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ width: 48, height: 48 }}>
              {post.author.firstName[0]}
            </Avatar>
            <Box>
              <Typography variant="subtitle1">
                {post.author.firstName} {post.author.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {format(new Date(post.createdAt), 'MMMM dd, yyyy')}
              </Typography>
            </Box>
            {post.isPublished && (
              <Chip label="Published" size="small" color="success" />
            )}
          </Box>
          
          {isAuthor && (
            <>
              <IconButton onClick={handleMenuOpen}>
                <MoreVert />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem onClick={handleEdit}>
                  <Edit sx={{ mr: 1 }} fontSize="small" />
                  Edit
                </MenuItem>
                <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
                  <Delete sx={{ mr: 1 }} fontSize="small" />
                  Delete
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>
        
        <Typography variant="h4" gutterBottom>
          {post.title}
        </Typography>
        
        {post.excerpt && (
          <Typography variant="subtitle1" color="text.secondary" paragraph>
            {post.excerpt}
          </Typography>
        )}
        
        <Divider sx={{ my: 3 }} />
        
        <Typography
          variant="body1"
          sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}
          paragraph
        >
          {post.content}
        </Typography>
        
        <Divider sx={{ my: 3 }} />
        
        <Box display="flex" gap={2}>
          <Button
            startIcon={
              post.isLikedByCurrentUser ? (
                <Favorite color="error" />
              ) : (
                <FavoriteBorder />
              )
            }
            onClick={handleLike}
            disabled={likePostMutation.isPending || unlikePostMutation.isPending}
          >
            {post.likesCount} {post.likesCount === 1 ? 'Like' : 'Likes'}
          </Button>
          <Typography variant="body2" color="text.secondary" sx={{ ml: 2, pt: 1 }}>
            {post.commentsCount} {post.commentsCount === 1 ? 'Comment' : 'Comments'}
          </Typography>
        </Box>
      </Paper>
      
      {/* Comments Section */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Comments
        </Typography>
        
        {/* Add Comment Form */}
        <Box component="form" onSubmit={handleSubmit(onSubmitComment)} mb={3}>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                placeholder="Write a comment..."
                multiline
                rows={3}
                error={!!errors.content}
                helperText={errors.content?.message}
                margin="normal"
              />
            )}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={createCommentMutation.isPending}
            sx={{ mt: 1 }}
          >
            {createCommentMutation.isPending ? 'Posting...' : 'Post Comment'}
          </Button>
        </Box>
        
        <Divider />
        
        {/* Comments List */}
        {commentsData && commentsData.comments.length > 0 ? (
          <List>
            {commentsData.comments.map((comment) => (
              <ListItem key={comment.id} alignItems="flex-start">
                <ListItemAvatar>
                  <Avatar>{comment.author.firstName[0]}</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box display="flex" gap={1} alignItems="center">
                      <Typography variant="subtitle2">
                        {comment.author.firstName} {comment.author.lastName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {format(new Date(comment.createdAt), 'MMM dd, yyyy')}
                      </Typography>
                    </Box>
                  }
                  secondary={
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      {comment.content}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Box py={3} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              No comments yet. Be the first to comment!
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};
export default BlogDetailPage;