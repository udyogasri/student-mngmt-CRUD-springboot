/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

import { PublicNavbar } from '../components/PublicNavbar';
import { PublicFooter } from '../components/PublicFooter';

// Icons
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import SchoolIcon from '@mui/icons-material/School';
import KeyIcon from '@mui/icons-material/Key';
import PersonIcon from '@mui/icons-material/Person';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import BadgeIcon from '@mui/icons-material/Badge';

const schema = yup.object({
  firstName: yup.string().required('First name is required').min(1, 'At least 1 character'),
  lastName: yup.string().required('Last name is required').min(1, 'At least 1 character'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  roleName: yup.string().oneOf(['admin', 'faculty', 'student'], 'Select a valid role').required('Role is required'),
  age: yup.number().typeError('Age is required').required('Age is required').min(1, 'Age must be at least 1').max(120, 'Age must be at most 120'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
}).required();

type FormData = yup.InferType<typeof schema>;

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const { showNotification } = useNotification();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

    const { register, handleSubmit, formState: { errors }, } = useForm<FormData>({
      resolver: yupResolver(schema) as any,
      defaultValues: { firstName: '', lastName: '', email: '', roleName: 'student', password: '', age: 18 }
    });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setApiError(null);
    try {
        // Map form to backend UserDTO/register payload
        const payload = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
          roleName: data.roleName,
          age: data.age,
        };
        await registerUser(payload);
      showNotification('Account created successfully!', 'success');
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.message || 'Registration failed. Try a different username/email.';
      setApiError(msg);
      showNotification(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box id="register-page-container" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <PublicNavbar />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', py: { xs: 4, md: 8 }, px: { xs: 2, sm: 3 } }}>
        <Card id="register-card" sx={{ width: '100%', maxWidth: 760, borderRadius: 4, overflow: 'hidden', boxShadow: 6 }}>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Grid container spacing={4} alignItems="center">
              <Grid size={{ xs: 12, md: 5 }}>
                <Stack spacing={2} sx={{ height: '100%', justifyContent: 'center' }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}><SchoolIcon fontSize="large" /></Avatar>
                  <Typography id="register-header-title" variant="h4" sx={{ fontWeight: 800 }}>
                    Create your account
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Join the Student Portal to manage courses, enrollments, and communication effortlessly.
                  </Typography>
                  <Box sx={{ bgcolor: 'grey.50', borderRadius: 3, p: 2 }}>
                    <Typography variant="body2" color="text.secondary">Secure registration, modern experience, and role-aware access from day one.</Typography>
                  </Box>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                {apiError && (
                  <Alert id="register-api-error" severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {apiError}
                  </Alert>
                )}

                <form id="register-form" onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField id="firstName" label="First Name" fullWidth margin="normal" {...register('firstName')} error={!!errors.firstName} helperText={errors.firstName?.message} slotProps={{ input: { startAdornment: (<InputAdornment position="start"><PersonIcon fontSize="small" sx={{ color: 'text.secondary' }} /></InputAdornment>) } }} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField id="lastName" label="Last Name" fullWidth margin="normal" {...register('lastName')} error={!!errors.lastName} helperText={errors.lastName?.message} slotProps={{ input: { startAdornment: (<InputAdornment position="start"><PersonIcon fontSize="small" sx={{ color: 'text.secondary' }} /></InputAdornment>) } }} />
                    </Grid>
                  </Grid>

                  <TextField
                    id="email"
                    label="Email Address"
                    fullWidth
                    margin="normal"
                    {...register('email')}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <MailOutlinedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                  <TextField
                    id="age"
                    label="Age"
                    type="number"
                    fullWidth
                    margin="normal"
                    {...register('age')}
                    error={!!errors.age}
                    helperText={errors.age?.message}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <BadgeIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                  <TextField
                    id="roleName"
                    select
                    label="Role"
                    fullWidth
                    margin="normal"
                    defaultValue="student"
                    {...register('roleName')}
                    error={!!errors.roleName}
                    helperText={errors.roleName?.message}
                  >
                    <MenuItem value="admin">Admin</MenuItem>
                    <MenuItem value="faculty">Faculty / Instructor</MenuItem>
                    <MenuItem value="student">Student</MenuItem>
                  </TextField>

                  <TextField
                    id="password"
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    margin="normal"
                    {...register('password')}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <KeyIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton id="toggle-register-password-visibility" aria-label="toggle password visibility" onClick={() => setShowPassword(!showPassword)} edge="end">
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                  <Button
                    id="register-submit-btn"
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    size="large"
                    disabled={loading}
                    sx={{ mt: 3, mb: 2, height: 48, borderRadius: 2, fontWeight: 700 }}
                  >
                    {loading ? <CircularProgress id="register-spinner-sub" size={24} color="inherit" /> : 'Register'}
                  </Button>
                </form>

                <Box sx={{ mt: 2, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    Already have an account?{' '}
                    <Link id="login-redirect-link" to="/login" style={{ fontWeight: 600, textDecoration: 'none', color: 'inherit' }}>
                      Sign In
                    </Link>
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
      <PublicFooter />
    </Box>
  );
};
