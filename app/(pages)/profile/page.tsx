"use client"
import {
  Container,
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Alert,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateProfileSchema, UpdateProfileFormData } from '@/app/schemas/user.schema';
import { useMyProfile, useUpdateProfile, useToggleVisibility, useDeleteAccount } from '@/app/hooks/user/useUser';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorMessage } from '../../components/common/ErrorMessage';
import { getErrorMessage } from '@/app/lib/axios'; 
import { useState, useEffect } from 'react';

const ProfilePage = () => {
  const { data: profile, isLoading, isError, error } = useMyProfile();
  const updateProfileMutation = useUpdateProfile();
  const toggleVisibilityMutation = useToggleVisibility();
  const deleteAccountMutation = useDeleteAccount();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      bio: '',
      avatarUrl: '',
    },
  });
  
  // Reset form when profile data loads
  useEffect(() => {
    if (profile) {
      reset({
        firstName: profile.firstName,
        lastName: profile.lastName,
        bio: profile.bio || '',
        avatarUrl: profile.avatarUrl || '',
      });
    }
  }, [profile, reset]);
  
  const onSubmit = (data: UpdateProfileFormData) => {
    updateProfileMutation.mutate(data);
  };
  
  const handleToggleVisibility = () => {
    if (profile) {
      toggleVisibilityMutation.mutate({ isPublic: !profile.isPublic });
    }
  };
  
  const handleDeleteAccount = () => {
    deleteAccountMutation.mutate();
  };
  
  if (isLoading) {
    return <LoadingSpinner message="Loading profile..." />;
  }
  
  if (isError) {
    return <ErrorMessage message={getErrorMessage(error)} />;
  }
  
  if (!profile) {
    return <ErrorMessage message="Profile not found" />;
  }
  
  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>
        My Profile
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Profile Information
        </Typography>
        
        {updateProfileMutation.isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {getErrorMessage(updateProfileMutation.error)}
          </Alert>
        )}
        
        {updateProfileMutation.isSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Profile updated successfully!
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="First Name"
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
                margin="normal"
              />
            )}
          />
          
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Last Name"
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
                margin="normal"
              />
            )}
          />
          
          <Controller
            name="bio"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Bio"
                multiline
                rows={4}
                error={!!errors.bio}
                helperText={errors.bio?.message}
                margin="normal"
              />
            )}
          />
          
          <Controller
            name="avatarUrl"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Avatar URL"
                error={!!errors.avatarUrl}
                helperText={errors.avatarUrl?.message}
                margin="normal"
              />
            )}
          />
          
          <Button
            type="submit"
            variant="contained"
            sx={{ mt: 2 }}
            disabled={updateProfileMutation.isPending || !isDirty}
          >
            {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </Box>
      </Paper>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Privacy Settings
        </Typography>
        
        <FormControlLabel
          control={
            <Switch
              checked={profile.isPublic}
              onChange={handleToggleVisibility}
              disabled={toggleVisibilityMutation.isPending}
            />
          }
          label={
            <Box>
              <Typography variant="body1">Public Profile</Typography>
              <Typography variant="body2" color="text.secondary">
                Allow others to view your profile
              </Typography>
            </Box>
          }
        />
      </Paper>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom color="error">
          Danger Zone
        </Typography>
        <Divider sx={{ mb: 2 }} />
        
        <Typography variant="body2" color="text.secondary" mb={2}>
          Once you delete your account, there is no going back. Please be certain.
        </Typography>
        
        <Button
          variant="outlined"
          color="error"
          onClick={() => setDeleteDialogOpen(true)}
        >
          Delete Account
        </Button>
      </Paper>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete your account? This action cannot be undone.
            All your posts and data will be permanently deleted.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteAccount}
            color="error"
            disabled={deleteAccountMutation.isPending}
          >
            {deleteAccountMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
export default ProfilePage;