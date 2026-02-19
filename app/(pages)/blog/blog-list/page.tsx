"use client"

import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Chip,
  Avatar,
  IconButton,
  Grid,
} from '@mui/material';
import { Favorite, FavoriteBorder, Comment, Visibility } from '@mui/icons-material';
import { usePosts } from '../../../hooks/blog/useBlog';
import { LoadingSpinner } from '@/app/components/common/LoadingSpinner'; 
import { ErrorMessage } from '@/app/components/common/ErrorMessage'; 
import { EmptyState } from '@/app/components/common/EmptyState'; 
import { getErrorMessage } from '../../../lib/axios';
import { useNavigate } from 'react-router';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

const BlogListPage = () => {
  const router=useRouter();
  const { data, isLoading, isError, error } = usePosts({ limit: 20 });
  
  if (isLoading) {
    return <LoadingSpinner message="Loading posts..." />;
  }
  
  if (isError) {
    return <ErrorMessage message={getErrorMessage(error)} />;
  }
  
  if (!data || data.posts.length === 0) {
    return (
      <EmptyState
        title="No posts yet"
        description="Be the first to create a blog post!"
        action={{
          label: 'Create Post',
          onClick: () => router.push('/blog/create-blog'),
        }}
      />
    );
  }
  
  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Blog Posts</Typography>
        <Button
          variant="contained"
          onClick={() => router.push('/blog/create-blog')}
        >
          Create Post
        </Button>
      </Box>
      
      <Grid container spacing={3}>
        {data.posts.map((post) => (
          <Grid   key={post.id}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar sx={{ mr: 1 }}>
                    {post.author.firstName[0]}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2">
                      {post.author.firstName} {post.author.lastName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                    </Typography>
                  </Box>
                  {post.isPublished && (
                    <Chip
                      label="Published"
                      size="small"
                      color="success"
                      sx={{ ml: 'auto' }}
                    />
                  )}
                </Box>
                
                <Typography variant="h6" gutterBottom>
                  {post.title}
                </Typography>
                
                {post.excerpt && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {post.excerpt}
                  </Typography>
                )}
              </CardContent>
              
              <CardActions sx={{ justifyContent: 'space-between', px: 2 }}>
                <Box display="flex" gap={1}>
                  <Box display="flex" alignItems="center">
                    <IconButton size="small" disabled>
                      {post.isLikedByCurrentUser ? (
                        <Favorite fontSize="small" color="error" />
                      ) : (
                        <FavoriteBorder fontSize="small" />
                      )}
                    </IconButton>
                    <Typography variant="caption">{post.likesCount}</Typography>
                  </Box>
                  
                  <Box display="flex" alignItems="center">
                    <IconButton size="small" disabled>
                      <Comment fontSize="small" />
                    </IconButton>
                    <Typography variant="caption">{post.commentsCount}</Typography>
                  </Box>
                </Box>
                
                <Button
                  size="small"
                  startIcon={<Visibility />}
                  onClick={() => router.push(`/blog/${post.id}`)}
                >
                  Read More
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
export default BlogListPage;