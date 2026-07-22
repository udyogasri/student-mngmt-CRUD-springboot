/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { courseService } from '../../services/courseService';
import { CourseDTO } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { ConfirmationDialog } from '../../components/ConfirmationDialog';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';

// Icons
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';
import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import RoomIcon from '@mui/icons-material/Room';
import LocalActivityIcon from '@mui/icons-material/LocalActivity';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';

export const MyCourses: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<CourseDTO[]>([]);
  const [tabValue, setTabValue] = useState(0); // 0: Registered, 1: Available Catalog

  // Action states
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [dropId, setDropId] = useState<string | null>(null);
  const [dropCode, setDropCode] = useState('');

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (err) {
      console.error(err);
      showNotification('Failed to load courses', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleEnroll = async (courseId: string) => {
    if (!user) return;
    setSubmittingId(courseId);
    try {
      const current = await (await import('../../services/userService')).userService.getUserById(user.id);
      const currentCourseIds = (current as any).courseIds || [];
      if (!currentCourseIds.map(String).includes(String(courseId))) currentCourseIds.push(courseId);
      await (await import('../../services/userService')).userService.updateUser(user.id, { ...(current as any), courseIds: currentCourseIds });
      showNotification('Registered in course successfully!', 'success');
      fetchCourses();
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to enroll in course', 'error');
    } finally {
      setSubmittingId(null);
    }
  };

  const handleDropClick = (courseId: string, name: string) => {
    setDropId(courseId);
    setDropCode(name);
  };

  const handleConfirmDrop = async () => {
    if (!user || !dropId) return;
    setSubmittingId(dropId);
    try {
      const current = await (await import('../../services/userService')).userService.getUserById(user.id);
      const currentCourseIds = (current as any).courseIds || [];
      const updated = currentCourseIds.filter((c: any) => String(c) !== String(dropId));
      await (await import('../../services/userService')).userService.updateUser(user.id, { ...(current as any), courseIds: updated });
      showNotification('Successfully dropped course.', 'warning');
      fetchCourses();
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to drop course', 'error');
    } finally {
      setSubmittingId(null);
      setDropId(null);
    }
  };

  if (!user) return null;

  // Filter lists
  const registeredCourses = courses.filter((c) => (c.userIds || []).map(String).includes(String(user.id)));
  const availableCourses = courses.filter((c) => !(c.userIds || []).map(String).includes(String(user.id)));

  const totalCredits = 0; // Backend does not provide credits

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress id="loading" size={44} />
      </Box>
    );
  }

  return (
    <Box id="my-courses-page">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
            My Courses & Catalog
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your registered subjects and add/drop modules.
          </Typography>
        </Box>
        <Chip
          id="total-credits-chip"
          icon={<LocalActivityIcon sx={{ color: 'primary.contrastText' }} />}
          label={`Enrolled Credit Load: ${totalCredits} hrs`}
          color="primary"
          sx={{ fontWeight: 'bold', fontSize: '0.85rem', p: 1.5, borderRadius: 2 }}
        />
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs id="courses-tabs" value={tabValue} onChange={(e, val) => setTabValue(val)} aria-label="student course tabs">
          <Tab id="tab-registered" label={`My Registered Classes (${registeredCourses.length})`} sx={{ fontWeight: 600, fontSize: '0.875rem' }} />
          <Tab id="tab-catalog" label={`Available Course Catalog (${availableCourses.length})`} sx={{ fontWeight: 600, fontSize: '0.875rem' }} />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      {tabValue === 0 ? (
        // Registered Classes Panel
        <Grid container id="registered-grid" spacing={3}>
          {registeredCourses.map((c) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={c.id}>
              <Card id={`registered-course-${c.id}`} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, height: 50, overflow: 'hidden' }}>{c.name}</Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, flexGrow: 1, height: 60, overflow: 'hidden' }}>{c.description}</Typography>

                  <Divider sx={{ mb: 2 }} />

                  <Stack spacing={1.5} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarMonthIcon fontSize="inherit" color="secondary" />
                      <Typography variant="caption" color="text.secondary">Course details available on backend</Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1.5}>
                    <Button
                      id={`classmates-btn-${c.id}`}
                      variant="outlined"
                      size="small"
                      fullWidth
                      onClick={() => navigate(`/courses/${c.id}/students`)}
                    >
                      Classmates
                    </Button>
                    <Button
                      id={`drop-btn-${c.id}`}
                      variant="contained"
                      color="error"
                      size="small"
                      fullWidth
                      startIcon={submittingId === c.id ? <CircularProgress size={14} color="inherit" /> : <RemoveCircleOutlinedIcon />}
                      disabled={submittingId === c.id}
                      onClick={() => handleDropClick(c.id, c.name)}
                    >
                      Drop Class
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {registeredCourses.length === 0 && (
            <Box sx={{ width: '100%', py: 8, textAlign: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                You have not registered for any classes yet. Click the <strong>Available Course Catalog</strong> tab to enroll.
              </Typography>
            </Box>
          )}
        </Grid>
      ) : (
        // Available Catalog Panel
        <Grid container id="catalog-grid" spacing={3}>
          {availableCourses.map((c) => {
            const isFull = false;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={c.id}>
                <Card id={`catalog-course-${c.id}`} sx={{ height: '100%', display: 'flex', flexDirection: 'column', opacity: isFull ? 0.8 : 1 }}>
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, height: 50, overflow: 'hidden' }}>{c.name}</Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3, flexGrow: 1, height: 60, overflow: 'hidden' }}>{c.description}</Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                      <Typography variant="caption" color="text.secondary">Roster size:</Typography>
                      <Chip id={`roster-availability-${c.id}`} label={`${(c.userIds || []).length} students`} color="primary" size="small" sx={{ fontWeight: 'bold' }} />
                    </Box>

                    <Button id={`enroll-btn-${c.id}`} variant="contained" color="primary" fullWidth startIcon={submittingId === c.id ? <CircularProgress size={14} color="inherit" /> : <AddCircleOutlinedIcon />} disabled={submittingId === c.id} onClick={() => handleEnroll(c.id)}>
                      {submittingId === c.id ? 'Registering...' : 'Register Course'}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
          {availableCourses.length === 0 && (
            <Box sx={{ width: '100%', py: 8, textAlign: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                You have registered for every single available course on offer!
              </Typography>
            </Box>
          )}
        </Grid>
      )}

      {/* Safety Drop Confirmation */}
      <ConfirmationDialog
        id="drop-course-dialog"
        open={Boolean(dropId)}
        title="Drop Registered Class"
        message={`Are you sure you want to drop your registration for ${dropCode}? You will lose access to all classes and rosters.`}
        confirmText="Confirm Drop"
        onConfirm={handleConfirmDrop}
        onClose={() => setDropId(null)}
        severity="warning"
      />
    </Box>
  );
};
