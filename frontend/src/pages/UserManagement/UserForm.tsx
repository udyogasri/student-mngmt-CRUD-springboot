/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { userService } from '../../services/userService';
import { useNotification } from '../../contexts/NotificationContext';
import { User, UserRole } from '../../types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';

// Icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const schema = yup.object({
  firstName: yup.string().required('First name is required').min(1, 'At least 1 character'),
  lastName: yup.string().required('Last name is required').min(1, 'At least 1 character'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  age: yup.number().nullable().notRequired().min(0).max(120),
  roleName: yup.string().oneOf(['admin', 'faculty', 'student'], 'Select a valid role').required('Role is required'),
  courseIds: yup.string().nullable().notRequired(), // comma separated ids for simple input
}).required();

type FormData = yup.InferType<typeof schema>;

export const UserForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const isEditMode = !!id;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      age: undefined,
      roleName: 'student',
      courseIds: '',
    }
  });

  // Fetch initial details if in edit mode
  useEffect(() => {
    if (isEditMode && id) {
      const loadUser = async () => {
        try {
          setFetching(true);
          const u = await userService.getUserById(id);
          reset({
            firstName: u.firstName || '',
            lastName: u.lastName || '',
            email: u.email || '',
            age: (u as any).age,
            roleName: (u as any).roleName || 'student',
            courseIds: (u.courseIds || []).join(','),
          });
        } catch (err) {
          console.error(err);
          showNotification('Failed to load user information', 'error');
          navigate('/users');
        } finally {
          setFetching(false);
        }
      };
      loadUser();
    }
  }, [id, isEditMode, reset]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const payload: any = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        age: data.age,
        roleName: data.roleName,
        courseIds: data.courseIds ? data.courseIds.split(',').map((s: string) => s.trim()) : [],
      };

      if (isEditMode && id) {
        await userService.updateUser(id, payload);
        showNotification('User profile updated successfully!', 'success');
      } else {
        await userService.createUser(payload);
        showNotification('User profile created successfully!', 'success');
      }
      navigate('/users');
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Operation failed. Double check inputs.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress id="form-spinner" size={44} />
      </Box>
    );
  }

  return (
    <Box id="user-form-page">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Button
          id="back-btn"
          variant="outlined"
          color="secondary"
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/users')}
          sx={{ borderRadius: 2 }}
        >
          Back
        </Button>
        <Typography variant="h2" sx={{ fontWeight: 800 }}>
          {isEditMode ? 'Edit User Profile' : 'Create New User'}
        </Typography>
      </Box>

      <Card id="user-form-card" sx={{ p: 1 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <form id="user-creation-form" onSubmit={handleSubmit(onSubmit)}>
             <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  id="firstName"
                  label="First Name"
                  fullWidth
                  {...register('firstName')}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  id="lastName"
                  label="Last Name"
                  fullWidth
                  {...register('lastName')}
                  error={!!errors.lastName}
                  helperText={errors.lastName?.message}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  id="email"
                  label="Email Address"
                  fullWidth
                  {...register('email')}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3 }}>
                <TextField
                  id="roleName"
                  select
                  label="System Role"
                  fullWidth
                  {...register('roleName')}
                  error={!!errors.roleName}
                  helperText={errors.roleName?.message}
                >
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="faculty">Faculty Member</MenuItem>
                  <MenuItem value="admin">Administrator</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 3 }}>
                <TextField
                  id="age"
                  label="Age"
                  type="number"
                  fullWidth
                  {...register('age')}
                  error={!!errors.age}
                  helperText={errors.age?.message}
                />
              </Grid>

              <Grid size={12}>
                <Divider sx={{ my: 1 }} />
              </Grid>

              <Grid size={12}>
                <TextField
                  id="courseIds"
                  label="Course IDs (comma separated)"
                  fullWidth
                  {...register('courseIds')}
                  error={!!errors.courseIds}
                  helperText={errors.courseIds?.message}
                />
              </Grid>

              <Grid size={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button id="cancel-form-btn" variant="outlined" color="secondary" onClick={() => navigate('/users')}>
                  Cancel
                </Button>
                <Button
                  id="submit-form-btn"
                  type="submit"
                  variant="contained"
                  color="success"
                  startIcon={loading ? <CircularProgress id="form-spinner-sub" size={16} color="inherit" /> : <SaveIcon />}
                  disabled={loading}
                  sx={{ px: 4 }}
                >
                  {loading ? 'Saving...' : 'Save Profile'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};
