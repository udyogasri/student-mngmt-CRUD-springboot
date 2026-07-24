/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { courseService } from '../../services/courseService';
import { userService } from '../../services/userService';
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
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';

// Icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const schema = yup.object({
  name: yup.string().required('Course Title is required').min(1, 'At least 1 character'),
  description: yup.string().nullable().notRequired(),
  userIds: yup.array().of(yup.string()).nullable().notRequired(),
}).required();

type FormData = yup.InferType<typeof schema>;

export const CourseForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const isEditMode = !!id;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [allUsers, setAllUsers] = useState<UserDTO[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      name: '',
      description: '',
      userIds: [],
    }
  });

  const selectedUserIds = watch('userIds') || [];
  const facultyUsers = allUsers.filter((user) => (user.roleName || 'student') === 'faculty');
  const studentUsers = allUsers.filter((user) => (user.roleName || 'student') === 'student');
  const selectedFacultyIds = facultyUsers
    .filter((user) => selectedUserIds.includes(String(user.id)))
    .map((user) => String(user.id));
  const selectedStudentIds = studentUsers
    .filter((user) => selectedUserIds.includes(String(user.id)))
    .map((user) => String(user.id));

  const syncUserIds = (nextFacultyIds: string[], nextStudentIds: string[]) => {
    const merged = Array.from(new Set([...nextFacultyIds, ...nextStudentIds]));
    setValue('userIds', merged, { shouldValidate: true, shouldDirty: true });
  };

  // Load instructor dropdown list and course details
  useEffect(() => {
    const loadData = async () => {
      try {
        setFetching(true);
        const usersList = await userService.getAllUsers();
        setAllUsers(usersList);

        if (isEditMode && id) {
          const c = await courseService.getCourseById(id);
          reset({
            name: c.name,
            description: c.description || '',
            userIds: (c.userIds || []).map((userId) => String(userId)),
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
      const payload = {
        ...data,
        userIds: (data.userIds || []).map((userId: string | number) => Number(userId)).filter((userId: number) => !Number.isNaN(userId)),
      };

      if (isEditMode && id) {
        await courseService.updateCourse(id, payload);
        showNotification('Course updated successfully!', 'success');
      } else {
        await courseService.createCourse(payload);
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

              <Grid size={{ xs: 12, md: 6 }}>
                <Autocomplete
                  multiple
                  disableCloseOnSelect
                  options={facultyUsers}
                  value={facultyUsers.filter((user) => selectedFacultyIds.includes(String(user.id)))}
                  onChange={(_, selectedFaculty) => {
                    const nextFacultyIds = selectedFaculty.map((user) => String(user.id));
                    syncUserIds(nextFacultyIds, selectedStudentIds);
                  }}
                  isOptionEqualToValue={(option, value) => String(option.id) === String(value.id)}
                  getOptionLabel={(user) => `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      id="assigned-faculty"
                      label="Assigned Faculty"
                      placeholder="Search faculty"
                      error={!!errors.userIds}
                      helperText={errors.userIds?.message || 'Select one or more faculty for this course.'}
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((user, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={user.id}
                        label={`${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email}
                      />
                    ))
                  }
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Autocomplete
                  multiple
                  disableCloseOnSelect
                  options={studentUsers}
                  value={studentUsers.filter((user) => selectedStudentIds.includes(String(user.id)))}
                  onChange={(_, selectedStudents) => {
                    const nextStudentIds = selectedStudents.map((user) => String(user.id));
                    syncUserIds(selectedFacultyIds, nextStudentIds);
                  }}
                  isOptionEqualToValue={(option, value) => String(option.id) === String(value.id)}
                  getOptionLabel={(user) => `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      id="assigned-students"
                      label="Assigned Students"
                      placeholder="Search students"
                      error={!!errors.userIds}
                      helperText={errors.userIds?.message || 'Select one or more students for this course.'}
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((user, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={user.id}
                        label={`${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email}
                      />
                    ))
                  }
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
