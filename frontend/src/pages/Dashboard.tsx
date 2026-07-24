/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { userService } from '../services/userService';
import { courseService } from '../services/courseService';
import { UserDTO, CourseDTO } from '../types';
import { StatCard } from '../components/StatCard';
import { RoleBadge } from '../components/RoleBadge';

import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import CircularProgress from '@mui/material/CircularProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';

// Icons
import PeopleIcon from '@mui/icons-material/People';
import BookIcon from '@mui/icons-material/Book';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PlusOneIcon from '@mui/icons-material/PlusOne';
import ClassIcon from '@mui/icons-material/Class';
import EventIcon from '@mui/icons-material/Event';
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<UserDTO[]>([]);
  const [courses, setCourses] = useState<CourseDTO[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const fetchedCourses = await courseService.getAllCourses();
        setCourses(fetchedCourses);

        if (user && (user.roleName === 'admin' || user.roleName === 'faculty')) {
          const fetchedUsers = await userService.getAllUsers();
          setUsers(fetchedUsers);
        }
      } catch (err) {
        console.error('Failed to load dashboard statistics', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const handleDataRefresh = () => {
      fetchData();
    };

    window.addEventListener('app-data-refresh', handleDataRefresh);
    return () => {
      window.removeEventListener('app-data-refresh', handleDataRefresh);
    };
  }, [user]);

  if (loading) {
    return (
      <Box 
        id="dashboard-loading"
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}
      >
        <CircularProgress id="dashboard-spinner" size={48} />
      </Box>
    );
  }

  // Count metrics
  const totalStudents = users.filter((u) => (u.roleName || 'student') === 'student').length;
  const totalFaculty = users.filter((u) => (u.roleName || 'student') === 'faculty').length;
  const totalCourses = courses.length;

  // --- RENDERING ADMIN DASHBOARD ---
  const renderAdminDashboard = () => {
    const recentUsers = [...users].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 5);
    const recentCourses = [...courses].slice(0, 4);

    return (
      <Box id="admin-dashboard">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
          Admin Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Campus overview, system statistics, and student administration controls.
        </Typography>

        {/* Core Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              id="stat-total-users"
              title="Total Students"
              value={totalStudents}
              icon={<PeopleIcon sx={{ fontSize: '1.75rem' }} />}
              color="primary"
              trend={{ value: '+8%', isPositive: true }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              id="stat-total-faculty"
              title="Faculty Members"
              value={totalFaculty}
              icon={<SchoolIcon sx={{ fontSize: '1.75rem' }} />}
              color="success"
              trend={{ value: 'Constant', isPositive: true }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              id="stat-total-courses"
              title="Active Courses"
              value={totalCourses}
              icon={<BookIcon sx={{ fontSize: '1.75rem' }} />}
              color="info"
              trend={{ value: '+4%', isPositive: true }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard
              id="stat-total-enrollments"
              title="Total Enrollments"
              value={courses.reduce((sum, c) => sum + ((c.userIds || []).length), 0)}
              icon={<AssignmentIcon sx={{ fontSize: '1.75rem' }} />}
              color="warning"
              trend={{ value: '+12%', isPositive: true }}
            />
          </Grid>
        </Grid>

        {/* Shortcuts & Tables */}
        <Grid container spacing={4}>
          {/* Quick Actions */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardHeader title={<Typography variant="h4" sx={{ fontWeight: 700 }}>Quick Operations</Typography>} />
              <Divider />
              <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, py: 3 }}>
                <Button
                  id="admin-create-user-shortcut"
                  variant="contained"
                  color="primary"
                  fullWidth
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/users/create')}
                  sx={{ py: 1.25 }}
                >
                  Create New User
                </Button>
                <Button
                  id="admin-create-course-shortcut"
                  variant="outlined"
                  color="primary"
                  fullWidth
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/courses/create')}
                  sx={{ py: 1.25 }}
                >
                  Create New Course
                </Button>
                <Button
                  id="admin-manage-users-shortcut"
                  variant="text"
                  color="secondary"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate('/users')}
                  sx={{ py: 1.25, justifyContent: 'space-between' }}
                >
                  Manage User Database
                </Button>
                <Button
                  id="admin-manage-courses-shortcut"
                  variant="text"
                  color="secondary"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate('/courses')}
                  sx={{ py: 1.25, justifyContent: 'space-between' }}
                >
                  Manage Campus Courses
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Recent Registrations */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card sx={{ height: '100%' }}>
              <CardHeader
                title={<Typography variant="h4" sx={{ fontWeight: 700 }}>Recent User Registrations</Typography>}
                action={
                  <Button id="view-all-users-btn" variant="text" size="small" onClick={() => navigate('/users')}>
                    View All
                  </Button>
                }
              />
              <Divider />
              <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
                <Table sx={{ minWidth: 400 }} aria-label="recent users table">
                  <TableHead>
                    <TableRow>
                      <TableCell>User</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Role</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentUsers.map((u) => (
                      <TableRow key={u.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell component="th" scope="row">
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ width: 32, height: 32 }}>
                              {(u.firstName || '').charAt(0)}{(u.lastName || '').charAt(0)}
                            </Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {`${u.firstName || ''} ${u.lastName || ''}`.trim()}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          <RoleBadge role={(u.roleName || 'student') as any} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>
        </Grid>
      </Box>
    );
  };

  // --- RENDERING FACULTY DASHBOARD ---
  const renderFacultyDashboard = () => {
    // Backend CourseDTO does not include instructor assignment fields.
    // Show faculty a high-level overview using available fields.
    const instructorCourses = courses; // show all courses (no instructor mapping available)
    const studentCount = courses.reduce((sum, c) => sum + ((c.userIds || []).length), 0);

    const displayName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim();

    return (
      <Box id="faculty-dashboard">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
          Welcome back, {displayName || 'Instructor'}!
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Overview of courses and enrollments you can access.
        </Typography>

        {/* Faculty Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard id="faculty-stat-my-courses" title="Courses" value={instructorCourses.length} icon={<BookIcon sx={{ fontSize: '1.75rem' }} />} color="primary" />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard id="faculty-stat-my-students" title="Total Enrollments" value={studentCount} icon={<PeopleIcon sx={{ fontSize: '1.75rem' }} />} color="success" />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard id="faculty-stat-total-credits" title="Total Credit Hours" value={0} icon={<ClassIcon sx={{ fontSize: '1.75rem' }} />} color="info" />
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardHeader title={<Typography variant="h4" sx={{ fontWeight: 700 }}>Quick Operations</Typography>} />
              <Divider />
              <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, py: 3 }}>
                <Button
                  id="faculty-manage-courses-roster-btn"
                  variant="contained"
                  color="primary"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate('/courses')}
                  sx={{ py: 1.25, justifyContent: 'space-between' }}
                >
                  Open Assigned Course Rosters
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title={<Typography variant="h4" sx={{ fontWeight: 700 }}>Available Courses</Typography>} action={<Button id="manage-courses-roster-btn" variant="outlined" size="small" onClick={() => navigate('/courses')}>Manage Courses</Button>} />
              <Divider />
              <CardContent sx={{ p: 0 }}>
                {instructorCourses.length === 0 ? (
                  <Box sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">No courses available.</Typography>
                  </Box>
                ) : (
                  <List sx={{ p: 1 }}>
                    {instructorCourses.map((c) => (
                      <ListItem key={c.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { borderBottom: 0 }, py: 2, px: 2 }}>
                        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                          <Grid item xs={12} sm={8}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{c.description}</Typography>
                          </Grid>
                          <Grid item xs={12} sm={4}>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                              <Chip label={`${(c.userIds || []).length} students`} size="small" />
                            </Box>
                          </Grid>
                        </Grid>
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title={<Typography variant="h4" sx={{ fontWeight: 700 }}>Student Roster Shortcuts</Typography>} />
              <Divider />
              <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="body2" color="text.secondary">Select a course below to view enrolled students and manage enrollments.</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 1 }}>
                  {instructorCourses.map((c) => (
                    <Button key={c.id} variant="outlined" color="secondary" fullWidth onClick={() => navigate(`/courses/${c.id}/students`)} sx={{ justifyContent: 'space-between', textAlign: 'left', py: 1.5, px: 2 }}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{(c.userIds || []).length} Students Enrolled</Typography>
                      </Box>
                      <ArrowForwardIcon fontSize="small" color="primary" />
                    </Button>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    );
  };

  // --- RENDERING STUDENT DASHBOARD ---
  const renderStudentDashboard = () => {
    // Use backend CourseDTO.userIds to determine enrolled courses for the student
    const studentCourses = courses.filter((c) => (c.userIds || []).map(String).includes(String(user?.id || '')));
    const totalCredits = 0; // backend does not provide credit information

    const displayName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim();

    return (
      <Box id="student-dashboard">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
          Welcome back, {displayName || 'Student'}!
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Access your enrolled courses and quick actions.
        </Typography>

        {/* Student Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard id="student-stat-my-classes" title="My Enrolled Courses" value={studentCourses.length} icon={<SchoolIcon sx={{ fontSize: '1.75rem' }} />} color="primary" />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard id="student-stat-credits" title="Enrolled Credits" value={`${totalCredits} hrs`} icon={<ClassIcon sx={{ fontSize: '1.75rem' }} />} color="success" />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard id="student-stat-gpa" title="Academic Standing (GPA)" value="3.82 / 4.0" icon={<AssignmentIcon sx={{ fontSize: '1.75rem' }} />} color="info" />
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Enrolled Courses detail list */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title={<Typography variant="h4" sx={{ fontWeight: 700 }}>My Active Course Load</Typography>} action={<Button id="explore-courses-btn" variant="contained" size="small" onClick={() => navigate('/my-courses')}>Explore Courses</Button>} />
              <Divider />
              <CardContent sx={{ p: 0 }}>
                {studentCourses.length === 0 ? (
                  <Box sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>You are not enrolled in any courses this semester.</Typography>
                    <Button id="enroll-first-course-btn" variant="contained" onClick={() => navigate('/my-courses')}>Enroll in your first Course</Button>
                  </Box>
                ) : (
                  <List sx={{ p: 1 }}>
                    {studentCourses.map((c) => (
                      <ListItem id={`student-enrolled-item-${c.id}`} key={c.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { borderBottom: 0 }, py: 2, px: 2 }}>
                        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                          <Grid item xs={12} sm={8}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{c.name}</Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{c.description}</Typography>
                            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                              <Chip label={`Enrolled`} color="success" size="small" sx={{ height: 20, fontSize: '0.7rem', fontWeight: 'bold' }} />
                            </Box>
                          </Grid>
                          <Grid item xs={12} sm={4}>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2 }}>
                              <Button id={`view-classmates-btn-${c.id}`} size="small" variant="text" sx={{ textTransform: 'none', fontSize: '0.75rem' }} onClick={() => navigate(`/courses/${c.id}/students`)}>View Classmates</Button>
                            </Box>
                          </Grid>
                        </Grid>
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Academic Standing Information */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardHeader title={<Typography variant="h4" sx={{ fontWeight: 700 }}>Academic Support</Typography>} />
              <Divider />
              <CardContent sx={{ flexGrow: 1, py: 3 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Need support with your registered subjects, grades, or schedule modifications?</Typography>
                <Stack spacing={2}>
                  <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>Advisor Office Hours</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Monday - Thursday: 10 AM - 4 PM</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Location: Administration Block, Room 12</Typography>
                  </Box>
                  <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>Key Dates</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>• Course Drop Deadline: Next Friday</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>• Midterm Examinations: Oct 12 - Oct 20</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    );
  };

  // Switch display based on logged-in user role
  if (!user) return null;

  switch (user.roleName) {
    case 'admin':
      return renderAdminDashboard();
    case 'faculty':
      return renderFacultyDashboard();
    case 'student':
      return renderStudentDashboard();
    default:
      return null;
  }
};
