/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../contexts/AuthContext';
import { userService } from '../services/userService';
import { useNotification } from '../contexts/NotificationContext';
import { RoleBadge } from '../components/RoleBadge';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';

// Icons
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import InfoIcon from '@mui/icons-material/Info';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

const schema = yup.object({
  firstName: yup.string().required('First name is required').min(1, 'At least 1 character'),
  lastName: yup.string().required('Last name is required').min(1, 'At least 1 character'),
  age: yup.number().nullable().notRequired().min(0).max(120),
}).required();

type FormData = yup.InferType<typeof schema>;

export const Profile: React.FC = () => {
  const { user, updateCurrentUserState } = useAuth();
  const { showNotification } = useNotification();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const { register, handleSubmit, reset, formState: { errors }, } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      firstName: '',
      lastName: '',
      age: undefined,
    }
  });

  // Fetch full user DTO for editing
  React.useEffect(() => {
    const load = async () => {
      if (!user) return;
      try {
        setFetching(true);
        const u = await userService.getUserById(user.id);
        reset({ firstName: u.firstName || '', lastName: u.lastName || '', age: (u as any).age });
      } catch (err) {
        // ignore; profile read-only fallback
      } finally {
        setFetching(false);
      }
    };
    load();
  }, [user, reset]);

  if (!user) return null;

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing && user) {
      reset({ firstName: user.firstName || '', lastName: user.lastName || '', age: undefined });
    }
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const payload: any = { firstName: data.firstName, lastName: data.lastName, age: data.age };
      const updatedUser = await userService.updateUser(user.id, payload);

      // Update auth user state with backend AuthUserResponse shape
      updateCurrentUserState({
        id: user.id,
        firstName: updatedUser.firstName || (user.firstName || ''),
        lastName: updatedUser.lastName || (user.lastName || ''),
        email: updatedUser.email || user.email,
        age: (updatedUser as any).age,
        roleName: (updatedUser as any).roleName || (user.roleName as any),
      });
      showNotification('Profile updated successfully!', 'success');
      setIsEditing(false);
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box id="profile-page">
      <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
        My Profile
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        View and update your personal information and contact details.
      </Typography>

      <Grid container spacing={4}>
        {/* Profile Card Left */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ textAlign: 'center', p: 3, height: '100%' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <Avatar id="profile-large-avatar" sx={{ width: 120, height: 120, mb: 1, bgcolor: 'primary.main', fontSize: '3rem', fontWeight: 'bold' }}>
                {(`${user.firstName || ''} ${user.lastName || ''}`.trim().split(' ').map(n => n[0]).join('') || (user.email || '').charAt(0).toUpperCase())}
              </Avatar>
              <Box>
                <Typography id="profile-fullname" variant="h3" sx={{ fontWeight: 800 }}>
                  {`${user.firstName || ''} ${user.lastName || ''}`.trim()}
                </Typography>
                <Typography id="profile-username" variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  @{(user.email || '').split('@')[0]}
                </Typography>
              </Box>

              <RoleBadge role={(user.roleName || 'student') as any} size="medium" />

              <Divider sx={{ width: '100%', my: 1 }} />

              <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1.5, textAlign: 'left' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <BusinessIcon color="secondary" fontSize="small" />
                  <Typography variant="body2" color="text.primary">
                    <strong>Department:</strong> {user.department || 'Not Specified'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <PhoneIcon color="secondary" fontSize="small" />
                  <Typography variant="body2" color="text.primary">
                    <strong>Phone:</strong> {user.phoneNumber || 'Not Specified'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <CalendarTodayIcon color="secondary" fontSize="small" />
                  <Typography variant="body2" color="text.primary">
                    <strong>Member Since:</strong> {new Date(user.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Edit Info Form Right */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%', p: 1 }}>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography id="profile-details-title" variant="h4" sx={{ fontWeight: 700 }}>
                  Personal Details
                </Typography>
                <Button
                  id="profile-edit-toggle-btn"
                  variant={isEditing ? 'outlined' : 'contained'}
                  color={isEditing ? 'secondary' : 'primary'}
                  startIcon={isEditing ? <CancelIcon /> : <EditIcon />}
                  onClick={handleEditToggle}
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </Button>
              </Box>

              <Divider sx={{ mb: 4 }} />

              {isEditing ? (
                <form id="profile-edit-form" onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField id="firstName" label="First Name" fullWidth {...register('firstName')} error={!!errors.firstName} helperText={errors.firstName?.message} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField id="lastName" label="Last Name" fullWidth {...register('lastName')} error={!!errors.lastName} helperText={errors.lastName?.message} />
                    </Grid>
                    <Grid size={12}>
                      <TextField id="age" label="Age" type="number" fullWidth {...register('age')} error={!!errors.age} helperText={errors.age?.message} />
                    </Grid>
                    <Grid size={12}>
                      <Button id="profile-save-btn" type="submit" variant="contained" color="success" startIcon={loading ? <CircularProgress id="profile-spinner-save" size={16} color="inherit" /> : <SaveIcon />} disabled={loading} sx={{ px: 4, height: 44 }}>{loading ? 'Saving...' : 'Save Changes'}</Button>
                    </Grid>
                  </Grid>
                </form>
              ) : (
                <Box id="profile-read-only-section">
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                        FULL NAME
                      </Typography>
                      <Typography id="view-profile-fullname" variant="body1" sx={{ fontWeight: 600 }}>
                        {`${user.firstName || ''} ${user.lastName || ''}`.trim()}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                        EMAIL ADDRESS
                      </Typography>
                      <Typography id="view-profile-email" variant="body1" sx={{ fontWeight: 600 }}>
                        {user.email}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>ROLE</Typography>
                      <RoleBadge role={(user.roleName || 'student') as any} size="medium" />
                    </Grid>
                    <Grid size={12}>
                      <Divider sx={{ my: 1 }} />
                    </Grid>
                    <Grid size={12}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                        BIO / ABOUT ME
                      </Typography>
                      <Typography id="view-profile-bio" variant="body1" sx={{ lineHeight: 1.6, fontStyle: !user.bio ? 'italic' : 'normal', color: !user.bio ? 'text.secondary' : 'text.primary' }}>
                        {user.bio || 'No bio provided. Click Edit Profile to add a bio.'}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
