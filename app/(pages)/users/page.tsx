"use client"
import {
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Box,
  TextField,
  Grid,
  Chip,
  Button,
} from '@mui/material';
import { Search, Person } from '@mui/icons-material';
import { useSearchProfiles } from '@/app/hooks/user/useUser'; 
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorMessage } from '../../components/common/ErrorMessage';
import { EmptyState } from '../../components/common/EmptyState';
import { getErrorMessage } from '@/app/lib/axios'; 
import { useState } from 'react';
import { format } from 'date-fns';

const UsersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { data, isLoading, isError, error } = useSearchProfiles({
    query: searchQuery,
  });
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is reactive through the query
  };
  
  if (isLoading) {
    return <LoadingSpinner message="Loading users..." />;
  }
  
  if (isError) {
    return <ErrorMessage message={getErrorMessage(error)} />;
  }
  
  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Discover Users
      </Typography>
      
      <Box component="form" onSubmit={handleSearch} mb={3}>
        <TextField
          fullWidth
          placeholder="Search users by name or username..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
          }}
        />
      </Box>
      
      {!data || data.profiles.length === 0 ? (
        <EmptyState
          icon={<Person sx={{ fontSize: 64, color: 'text.secondary' }} />}
          title="No users found"
          description="Try adjusting your search criteria"
        />
      ) : (
        <Grid container spacing={3}>
          {data.profiles.map((profile) => (
            <Grid  key={profile.id}>
              <Card>
                <CardContent>
                  <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                    <Avatar sx={{ width: 64, height: 64, mb: 2 }}>
                      {profile.firstName[0]}
                    </Avatar>
                    
                    <Typography variant="h6" gutterBottom>
                      {profile.firstName} {profile.lastName}
                    </Typography>
                    
                    <Chip
                      label={`@${profile.username}`}
                      size="small"
                      sx={{ mb: 2 }}
                    />
                    
                    {profile.bio && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          mb: 2,
                        }}
                      >
                        {profile.bio}
                      </Typography>
                    )}
                    
                    <Typography variant="caption" color="text.secondary">
                      Joined {format(new Date(profile.createdAt), 'MMM yyyy')}
                    </Typography>
                    
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{ mt: 2 }}
                      fullWidth
                    >
                      View Profile
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};
export default UsersPage;