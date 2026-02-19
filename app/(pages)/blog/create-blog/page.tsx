"use client"

import {
  Container,
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Switch,
  Alert,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createPostSchema,
  CreatePostFormData,
} from '../../../schemas/blog.schema';
import { useCreatePost } from '../../../hooks/blog/useBlog';
import { getErrorMessage } from '../../../lib/axios';
import { useRouter } from 'next/navigation';

const BlogCreatePage = () => {
  const router=useRouter();
  const createPostMutation = useCreatePost();
  
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePostFormData>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: '',
      excerpt: '',
      content: '',
      isPublished: false,
    },
  });
  
  const onSubmit = (data: CreatePostFormData) => {
    createPostMutation.mutate(data);
  };
  
  return (
    <Container maxWidth="md">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Create Blog Post</Typography>
        <Button variant="outlined" onClick={() => router.push('/blog/blog-list')}>
          Cancel
        </Button>
      </Box>
      
      <Paper sx={{ p: 3 }}>
        {createPostMutation.isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {getErrorMessage(createPostMutation.error)}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Title"
                error={!!errors.title}
                helperText={errors.title?.message}
                margin="normal"
                autoFocus
              />
            )}
          />
          
          <Controller
            name="excerpt"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Excerpt (optional)"
                multiline
                rows={2}
                error={!!errors.excerpt}
                helperText={errors.excerpt?.message || 'Brief summary of your post'}
                margin="normal"
              />
            )}
          />
          
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Content"
                multiline
                rows={12}
                error={!!errors.content}
                helperText={errors.content?.message}
                margin="normal"
              />
            )}
          />
          
          <Controller
            name="isPublished"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Switch {...field} checked={field.value} />}
                label={
                  <Box>
                    <Typography variant="body1">Publish immediately</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Make this post visible to everyone
                    </Typography>
                  </Box>
                }
                sx={{ mt: 2 }}
              />
            )}
          />
          
          <Box display="flex" gap={2} mt={3}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={createPostMutation.isPending}
            >
              {createPostMutation.isPending ? 'Creating...' : 'Create Post'}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => router.push('/blog/blog-list')}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};
export default BlogCreatePage;