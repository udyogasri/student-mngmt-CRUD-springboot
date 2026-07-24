/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { courseService } from '../../services/courseService';
import { userService } from '../../services/userService';
import { CourseDTO, UserDTO } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { ConfirmationDialog } from '../../components/ConfirmationDialog';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';

// Icons
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import InfoIcon from '@mui/icons-material/Info';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import RoomIcon from '@mui/icons-material/Room';

export const CourseStudents: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState<CourseDTO | null>(null);
  const [enrolledStudents, setEnrolledStudents] = useState<UserDTO[]>([]);
  const [allStudents, setAllStudents] = useState<UserDTO[]>([]);

  // Backend does not provide capacity info — treat course as never full
  const isFull = false;

  // Enroll state
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [enrolling, setEnrolling] = useState(false);

  // Unenroll states
  const [unenrollId, setUnenrollId] = useState<string | null>(null);
  const [unenrollName, setUnenrollName] = useState('');

  const loadCourseData = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const c = await courseService.getCourseById(id);
      setCourse(c);

      const rosterStudents = await courseService.getUsersForCourse(id);
      setEnrolledStudents(rosterStudents);

      const usersList = await userService.getAllUsers();
      const enrolledStudentIds = new Set(rosterStudents.map((student) => String(student.id)));
      const studentAccounts = usersList.filter(
        (u) => (u.roleName || 'student') === 'student' && !enrolledStudentIds.has(String(u.id))
      );
      setAllStudents(studentAccounts);
    } catch (err) {
      console.error(err);
      showNotification('Failed to load course student rosters', 'error');
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourseData();
  }, [id]);

  const handleEnrollStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !selectedStudentId) return;

    setEnrolling(true);
    try {
      // Enrollment is modeled by updating the student's courseIds
      const student = await userService.getUserById(selectedStudentId);
      const currentCourseIds = (student as any).courseIds || [];
      if (!currentCourseIds.map(String).includes(String(id))) currentCourseIds.push(id);
      await userService.updateUser(selectedStudentId, { ...(student as any), courseIds: currentCourseIds });
      showNotification('Student registered successfully in this course!', 'success');
      setSelectedStudentId('');
      loadCourseData();
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to enroll student', 'error');
    } finally {
      setEnrolling(false);
    }
  };

  const handleUnenrollClick = (sid: string, name: string) => {
    setUnenrollId(sid);
    setUnenrollName(name);
  };

  const handleConfirmUnenroll = async () => {
    if (!id || !unenrollId) return;
    try {
      const student = await userService.getUserById(unenrollId);
      const currentCourseIds = (student as any).courseIds || [];
      const updated = currentCourseIds.filter((c: any) => String(c) !== String(id));
      await userService.updateUser(unenrollId, { ...(student as any), courseIds: updated });
      showNotification('Student unenrolled successfully.', 'success');
      loadCourseData();
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to unenroll student', 'error');
    } finally {
      setUnenrollId(null);
    }
  };

  // Permission checks
  const canModifyRoster = () => {
    if (!user || !course) return false;
    if ((user.roleName || 'student') === 'admin') return true;
    return (user.roleName || 'student') === 'faculty' && (course.userIds || []).map(String).includes(String(user.id));
  };

  const canViewRoster = () => {
    if (!user || !course) return false;
    if ((user.roleName || 'student') === 'admin') return true;
    return (user.roleName || 'student') === 'faculty' && (course.userIds || []).map(String).includes(String(user.id));
  };

  if (!canViewRoster() && !loading) {
    return (
      <Box sx={{ py: 6 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Access denied</Typography>
        <Typography variant="body1" color="text.secondary">You are not assigned to this course roster.</Typography>
      </Box>
    );
  }

  if (loading || !course) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress id="loading-spinner" size={44} />
      </Box>
    );
  }

  // Backend does not expose maxStudents; skip capacity checks

  return (
    <Box id="course-students-roster-page">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Button
          id="back-btn"
          variant="outlined"
          color="secondary"
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ borderRadius: 2 }}
        >
          Back
        </Button>
        <Typography variant="h2" sx={{ fontWeight: 800 }}>
          Course Roster
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Course Briefing Card */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%', p: 1 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Box>
                  <Typography id="course-roster-title" variant="h3" sx={{ fontWeight: 800, mt: 1.5 }}>
                  {course.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.6 }}>
                  {course.description}
                </Typography>
              </Box>

              <Divider />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {/* Backend does not provide schedule/location/instructor as top-level fields; show what exists */}
              </Box>

              <Divider />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Student Count:</Typography>
                <Chip id="roster-size-chip" label={`${enrolledStudents.length} students`} color="primary" sx={{ fontWeight: 'bold' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Students Table / Grid */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              
              {/* Quick Enroll Form (Faculty/Admin only) */}
              {canModifyRoster() && (
                <Box component="form" id="enroll-student-form" onSubmit={handleEnrollStudent} sx={{ mb: 4 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                    Register Student to Course
                  </Typography>
                  <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                    <Grid size={{ xs: 12, sm: 8 }}>
                      <TextField
                        id="student-select"
                        select
                        label="Choose from All Active Students"
                        fullWidth
                        size="small"
                        value={selectedStudentId}
                        onChange={(e) => setSelectedStudentId(e.target.value)}
                        disabled={isFull}
                      >
                        <MenuItem value="">Select student...</MenuItem>
                        {allStudents.map((s) => (
                          <MenuItem key={s.id} value={s.id}>
                            {`${s.firstName || ''} ${s.lastName || ''}`.trim()} ({s.email})
                          </MenuItem>
                        ))}
                        {allStudents.length === 0 && (
                          <MenuItem value="" disabled>All active students are enrolled</MenuItem>
                        )}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Button
                        id="enroll-submit-btn"
                        type="submit"
                        variant="contained"
                        color="success"
                        fullWidth
                        startIcon={enrolling ? <CircularProgress id="form-sub-spin" size={16} color="inherit" /> : <PersonAddIcon />}
                        disabled={enrolling || !selectedStudentId || isFull}
                        sx={{ height: 40 }}
                      >
                        {isFull ? 'Course Full' : enrolling ? 'Registering...' : 'Add Student'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              )}

              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                Current Course List
              </Typography>

              <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                <Table id="roster-table" size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Student Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Department</TableCell>
                      {canModifyRoster() && <TableCell align="right">Actions</TableCell>}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {enrolledStudents.map((student) => (
                      <TableRow id={`roster-row-${student.id}`} key={student.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1 }}>
                            <Avatar sx={{ width: 32, height: 32 }}>{(student.firstName || '').charAt(0)}{(student.lastName || '').charAt(0)}</Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{`${student.firstName || ''} ${student.lastName || ''}`.trim()}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{student.email}</TableCell>
                        <TableCell>—</TableCell>
                        {canModifyRoster() && (
                          <TableCell align="right">
                            <IconButton
                              id={`remove-student-btn-${student.id}`}
                              size="small"
                              color="error"
                              onClick={() => handleUnenrollClick(student.id, `${student.firstName || ''} ${student.lastName || ''}`.trim())}
                            >
                              <PersonRemoveIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        )}
                      </TableRow>
                    ))}
                    {enrolledStudents.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={canModifyRoster() ? 4 : 3} align="center" sx={{ py: 6 }}>
                          <Typography variant="body2" color="text.secondary">
                            No students are currently registered in this course.
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Unenroll Safety Dialog */}
      <ConfirmationDialog
        id="remove-student-dialog"
        open={Boolean(unenrollId)}
        title="Unenroll Student"
        message={`Are you sure you want to remove ${unenrollName} from ${course?.name}? They will no longer receive assignments or grades for this subject.`}
        confirmText="Confirm Removal"
        onConfirm={handleConfirmUnenroll}
        onClose={() => setUnenrollId(null)}
        severity="warning"
      />
    </Box>
  );
};
