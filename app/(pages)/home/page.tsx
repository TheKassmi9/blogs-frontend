"use client"

import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import { Article, Person, Group, Add } from '@mui/icons-material';
import { useRouter } from 'next/navigation'; 

const HomePage = () => {
  const router=useRouter();
  
  const features = [
    {
      icon: <Article sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Blog Posts',
      description: 'Read and create engaging blog posts',
      action: () => router.push('/blog/blog-list'), 
    },
    {
      icon: <Add sx={{ fontSize: 48, color: 'secondary.main' }} />,
      title: 'Create Post',
      description: 'Share your thoughts with the world',
      action: () => router.push('/blog/create-blog'),
    },
    {
      icon: <Person sx={{ fontSize: 48, color: 'success.main' }} />,
      title: 'My Profile',
      description: 'Manage your profile and settings',
      action: () => router.push('/profile'),
    },
    {
      icon: <Group sx={{ fontSize: 48, color: 'info.main' }} />,
      title: 'Discover Users',
      description: 'Find and connect with other users',
      action: () => router.push('/users'),
    },
  ];
  
  return (
    <Container maxWidth="lg">
      <Box textAlign="center" py={6}>
        <Typography variant="h3" gutterBottom>
          Welcome to Blog Management App
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Create, share, and discover amazing blog posts
        </Typography>
      </Box>
      
      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid key={index}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={feature.action}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box mb={2}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      <Box textAlign="center" mt={6}>
        <Button
          variant="contained"
          size="large"
          onClick={() => router.push('/blog/create-blog')}
        >
          Get Started - Create Your First Post
        </Button>
      </Box>
    </Container>
  );
};
export default HomePage;