/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { userService } from '../../services/userService';
import { courseService } from '../../services/courseService';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { CourseDTO } from '../../types';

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
  firstName: yup.string().required('First name is required').min(1, 'At least 1 character'),
  lastName: yup.string().required('Last name is required').min(1, 'At least 1 character'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  age: yup.number().nullable().notRequired().min(0).max(120),
  roleName: yup.string().oneOf(['admin', 'faculty', 'student'], 'Select a valid role').required('Role is required'),
  password: yup
    .string()
    .nullable()
    .transform((value, originalValue) => (typeof originalValue === 'string' && originalValue.trim() === '' ? undefined : value))
    .min(6, 'Password must be at least 6 characters')
    .notRequired(),
  courseIds: yup.array().of(yup.string()).nullable().notRequired(),
}).required();

type FormData = yup.InferType<typeof schema>;

export const UserForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { showNotification } = useNotification();

  const isEditMode = !!id;
  const isFacultyUser = (currentUser?.roleName || 'student') === 'faculty';
  const isAdminUser = (currentUser?.roleName || 'student') === 'admin';
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [courses, setCourses] = useState<CourseDTO[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      age: undefined,
      roleName: 'student',
      password: '',
      courseIds: [],
    }
  });

  const selectedCourseIds = watch('courseIds') || [];
  const watchedRoleName = watch('roleName');

  // Fetch initial details if in edit mode
  useEffect(() => {
    const loadFormData = async () => {
      try {
        setFetching(true);
        const availableCourses = await courseService.getAllCourses();
        setCourses(availableCourses);

        if (isEditMode && id) {
          const u = await userService.getUserById(id);
          const loadedRoleName = String((u as any).roleName || 'student').toLowerCase();
          const normalizedRoleName = isFacultyUser
            ? 'student'
            : ['admin', 'faculty', 'student'].includes(loadedRoleName)
              ? loadedRoleName
              : 'student';
          const defaultCourseIds = (u.courseIds || []).filter((courseId: string | number) =>
            availableCourses.some((course) => String(course.id) === String(courseId))
          ).map((courseId: string | number) => String(courseId));

          if (isFacultyUser && !isAdminUser && defaultCourseIds.length === 0) {
            const facultyCourseIds = availableCourses
              .filter((course) => (course.userIds || []).map(String).includes(String(currentUser?.id)))
              .map((course) => String(course.id));
            defaultCourseIds.push(...facultyCourseIds);
          }

          reset({
            firstName: u.firstName || '',
            lastName: u.lastName || '',
            email: u.email || '',
            age: (u as any).age,
            roleName: normalizedRoleName,
            password: '',
            courseIds: defaultCourseIds,
          });
        } else if (!isEditMode && isFacultyUser) {
          const defaultCourseIds = availableCourses
            .filter((course) => (course.userIds || []).map(String).includes(String(currentUser?.id)))
            .map((course) => String(course.id));

          reset({
            firstName: '',
            lastName: '',
            email: '',
            age: undefined,
            roleName: 'student',
            password: '',
            courseIds: defaultCourseIds,
          });
        }
      } catch (err) {
        console.error(err);
        showNotification('Failed to load user information', 'error');
        navigate('/users');
      } finally {
        setFetching(false);
      }
    };

    loadFormData();
  }, [id, isEditMode, reset]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (!isEditMode && (!data.password || data.password.trim().length < 6)) {
        showNotification('Password is required and must be at least 6 characters.', 'error');
        return;
      }

      if (!isEditMode && isFacultyUser && (!data.courseIds || data.courseIds.length === 0)) {
        showNotification('Please select at least one of your assigned courses before creating the student.', 'error');
        return;
      }

      if (isFacultyUser && !isAdminUser && data.roleName !== 'student') {
        showNotification('Faculty can only manage student users.', 'error');
        return;
      }

      if (isFacultyUser && !isAdminUser && (!data.courseIds || data.courseIds.length === 0)) {
        showNotification('Please select at least one of your assigned courses before saving the student.', 'error');
        return;
      }

      const payload: any = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        age: data.age,
        roleName: String(data.roleName || 'student').toLowerCase(),
        courseIds: (data.courseIds || []).map((courseId: string | undefined) => Number(courseId)).filter((id: number) => !Number.isNaN(id)),
        ...(data.password?.trim() ? { password: data.password.trim() } : {}),
      };

      if (isEditMode && id) {
        await userService.updateUser(id, payload);
        showNotification('User profile updated successfully!', 'success');
      } else {
        await userService.createUser(payload);
        showNotification('User profile created successfully!', 'success');
      }

      window.dispatchEvent(new Event('app-data-refresh'));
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

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  id="password"
                  label={isEditMode ? 'New Password (optional)' : 'Password'}
                  type="password"
                  fullWidth
                  autoComplete="new-password"
                  {...register('password')}
                  error={!!errors.password}
                  helperText={isEditMode ? 'Leave blank to keep the current password.' : errors.password?.message}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Controller
                      name="roleName"
                      control={control}
                      render={({ field }) => {
                        const isRoleDisabled = isFacultyUser && !isAdminUser && isEditMode;
                        const currentValue = watchedRoleName || field.value || 'student';
                        
                        return (
                          <TextField
                            id="roleName"
                            select
                            label="System Role"
                            fullWidth
                            value={currentValue}
                            onChange={(e) => {
                              const newValue = e.target.value;
                              field.onChange(newValue);
                            }}
                            error={!!errors.roleName}
                            helperText={errors.roleName?.message || (isRoleDisabled ? 'Faculty can only manage student roles.' : '')}
                            disabled={isRoleDisabled}
                          >
                            <MenuItem value="student">Student</MenuItem>
                            <MenuItem value="faculty" disabled={isFacultyUser && !isAdminUser}>Faculty Member</MenuItem>
                            <MenuItem value="admin" disabled={isFacultyUser && !isAdminUser}>Administrator</MenuItem>
                          </TextField>
                        );
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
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
                </Grid>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Autocomplete
                  multiple
                  disableCloseOnSelect
                  options={courses}
                  value={courses.filter((course) => selectedCourseIds.includes(String(course.id)))}
                  onChange={(_, selectedCourses) => {
                    setValue('courseIds', selectedCourses.map((course) => String(course.id)), { shouldValidate: true, shouldDirty: true });
                  }}
                  isOptionEqualToValue={(option, value) => String(option.id) === String(value.id)}
                  getOptionLabel={(course) => course.name}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      id="courseIds"
                      label="Courses"
                      placeholder="Search courses"
                      error={!!errors.courseIds || (!isEditMode && isFacultyUser && selectedCourseIds.length === 0)}
                      helperText={
                        errors.courseIds?.message ||
                        (!isEditMode && isFacultyUser && selectedCourseIds.length === 0
                          ? 'Select at least one of your assigned courses before creating the student.'
                          : isFacultyUser
                            ? 'Select one or more of your assigned courses for this student.'
                            : 'Select one or more course assignments.')
                      }
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((course, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={course.id}
                        label={course.name}
                      />
                    ))
                  }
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
