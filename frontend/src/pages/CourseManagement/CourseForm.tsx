/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { courseService } from '../../services/courseService';
import { userService } from '../../services/userService';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { UserDTO } from '../../types';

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
  name: yup.string().required('Course Title is required').min(1, 'At least 1 character'),
  description: yup.string().nullable().notRequired(),
  userIds: yup.string().nullable().notRequired(), // comma separated ids
}).required();

type FormData = yup.InferType<typeof schema>;

export const CourseForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const isEditMode = !!id;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [allUsers, setAllUsers] = useState<UserDTO[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      name: '',
      description: '',
      userIds: '',
    }
  });

  // Load instructor dropdown list and course details
  useEffect(() => {
    const loadData = async () => {
      try {
        setFetching(true);
        // Load instructors
        const usersList = await userService.getAllUsers();
        setAllUsers(usersList);

        // Load course details if editing
        if (isEditMode && id) {
          const c = await courseService.getCourseById(id);
          reset({
            name: c.name,
            description: c.description || '',
            userIds: (c.userIds || []).join(','),
          });
        }
      } catch (err) {
        console.error(err);
        showNotification('Failed to initialize form data', 'error');
        navigate('/courses');
      } finally {
        setFetching(false);
      }
    };
    loadData();
  }, [id, isEditMode, reset]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      if (isEditMode && id) {
        await courseService.updateCourse(id, data);
        showNotification('Course updated successfully!', 'success');
      } else {
        await courseService.createCourse(data);
        showNotification('Course created successfully!', 'success');
      }
      navigate('/courses');
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Operation failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress id="course-form-spinner" size={44} />
      </Box>
    );
  }

  return (
    <Box id="course-form-page">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Button
          id="back-btn"
          variant="outlined"
          color="secondary"
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/courses')}
          sx={{ borderRadius: 2 }}
        >
          Back
        </Button>
        <Typography variant="h2" sx={{ fontWeight: 800 }}>
          {isEditMode ? 'Edit Course Details' : 'Create New Course Schedule'}
        </Typography>
      </Box>

      <Card id="course-form-card" sx={{ p: 1 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <form id="course-details-form" onSubmit={handleSubmit(onSubmit)}>
             <Grid container spacing={3}>

                <Grid size={12}>
                  <TextField
                    id="name"
                    label="Course Title"
                    placeholder="e.g., Introduction to Computer Science"
                    fullWidth
                    {...register('name')}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                </Grid>

              <Grid size={12}>
                <TextField
                  id="description"
                  label="Course Description"
                  placeholder="Detail the course curricula, expectations, and prerequisites..."
                  fullWidth
                  multiline
                  rows={4}
                  {...register('description')}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                />
              </Grid>

              <Grid size={12}>
                <Divider sx={{ my: 1 }} />
              </Grid>

              <Grid size={12}>
                <TextField
                  id="userIds"
                  label="User IDs (comma separated)"
                  placeholder="Assign faculty and students by user IDs"
                  fullWidth
                  {...register('userIds')}
                  error={!!errors.userIds}
                  helperText={errors.userIds?.message}
                />
              </Grid>

              <Grid size={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button id="cancel-btn" variant="outlined" color="secondary" onClick={() => navigate('/courses')}>
                  Cancel
                </Button>
                <Button
                  id="submit-btn"
                  type="submit"
                  variant="contained"
                  color="success"
                  startIcon={loading ? <CircularProgress id="spinner" size={16} color="inherit" /> : <SaveIcon />}
                  disabled={loading}
                  sx={{ px: 4 }}
                >
                  {loading ? 'Saving...' : 'Save Course Schedule'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};
