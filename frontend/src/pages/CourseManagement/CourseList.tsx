/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

// Icons
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import GroupIcon from '@mui/icons-material/Group';

export const CourseList: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<CourseDTO[]>([]);
  const [allUsers, setAllUsers] = useState<UserDTO[]>([]);
  const [facultyUsers, setFacultyUsers] = useState<UserDTO[]>([]);

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [facultyFilter, setFacultyFilter] = useState<string>('all');
  // credits removed — backend does not provide credit info

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Deletion modal states
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState('');

  const fetchCoursesAndFaculty = async () => {
    try {
      setLoading(true);
      const fetchedCourses = await courseService.getAllCourses();
      setCourses(fetchedCourses);

      const fetchedUsers = await userService.getAllUsers();
      setAllUsers(fetchedUsers);
      setFacultyUsers(fetchedUsers.filter((u: any) => (u.roleName || 'student') === 'faculty'));
    } catch (err) {
      console.error(err);
      showNotification('Failed to load course schedules', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoursesAndFaculty();
  }, []);

  const handleDeleteClick = (id: string, name: string) => {
    setDeleteId(id);
    setDeleteName(name);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    try {
      await courseService.deleteCourse(deleteId);
      showNotification('Course deleted successfully!', 'success');
      fetchCoursesAndFaculty();
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to delete course', 'error');
    } finally {
      setDeleteId(null);
    }
  };

  const handlePageChange = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  useEffect(() => {
    setPage(0);
  }, [searchTerm, facultyFilter]);

  // Filters logic (search by name/description)
  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      (c.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.description || '').toLowerCase().includes(searchTerm.toLowerCase());

    // If faculty filter is set, ensure the selected faculty user id exists in course.userIds
    const matchesFaculty =
      facultyFilter === 'all' || (c.userIds || []).map(String).includes(String(facultyFilter));

    return matchesSearch && matchesFaculty;
  });

  const paginatedCourses = filteredCourses.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const isAdmin = (user?.roleName || 'student') === 'admin';
  const getStudentEnrollmentCount = (course: CourseDTO) => {
    return allUsers.filter((u) => {
      const roleName = (u.roleName || 'student') as string;
      return roleName === 'student' && (course.userIds || []).map(String).includes(String(u.id));
    }).length;
  };

  const getFacultyNames = (course: CourseDTO) => {
    return allUsers
      .filter((u) => {
        const roleName = (u.roleName || 'student') as string;
        return roleName === 'faculty' && (course.userIds || []).map(String).includes(String(u.id));
      })
      .map((u) => `${u.firstName || ''} ${u.lastName || ''}`.trim() || u.email)
      .join(', ');
  };

  const isCourseOwnedByMe = (course: CourseDTO) => {
    if (!user) return false;
    if (isAdmin) return true;
    return (course.userIds || []).map(String).includes(String(user.id));
  };

  return (
    <Box id="course-management-page">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
            Course Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Organize lectures, schedule timings, assign instructors, and handle student registers.
          </Typography>
        </Box>
        {isAdmin && (
          <Button
            id="create-course-btn"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => navigate('/courses/create')}
            sx={{ height: 42, borderRadius: 2 }}
          >
            Create Course
          </Button>
        )}
      </Box>

      {/* Course Search & Filter */}
      <Card id="courses-filters-card" sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 8 }}>
              <TextField
                id="course-search"
                label="Search Courses"
                placeholder="Search by name, description, or instructor..."
                fullWidth
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: <SearchIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />,
                  }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField
                id="course-faculty-filter"
                select
                label="Filter by Faculty"
                fullWidth
                size="small"
                value={facultyFilter}
                onChange={(e) => setFacultyFilter(e.target.value)}
              >
                <MenuItem value="all">All Faculty</MenuItem>
                {facultyUsers.map((f) => (
                  <MenuItem key={f.id} value={f.id}>
                    {`${f.firstName || ''} ${f.lastName || ''}`.trim()}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            {/* credits filter removed — backend does not provide credit info */}
          </Grid>
        </CardContent>
      </Card>

      {/* Courses Database Results */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress id="courses-table-spinner" size={40} />
        </Box>
      ) : (
        <Card id="courses-table-card">
          <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
            <Table id="courses-data-table" sx={{ minWidth: 650 }} aria-label="course lists table">
              <TableHead>
                <TableRow>
                  <TableCell>Course Title</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Faculty</TableCell>
                  <TableCell>Enrolled Students</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedCourses.map((c) => {
                  const isOwned = isCourseOwnedByMe(c);
                  return (
                    <TableRow id={`course-row-${c.id}`} key={c.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{c.name}</TableCell>
                      <TableCell>{c.description || '—'}</TableCell>
                      <TableCell>{getFacultyNames(c) || '—'}</TableCell>
                      <TableCell>
                        <Chip id={`enrollment-chip-${c.id}`} label={`${getStudentEnrollmentCount(c)}`} size="small" />
                      </TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                          <Tooltip title="View Student Roster">
                            <IconButton id={`roster-btn-${c.id}`} size="small" color="info" onClick={() => navigate(`/courses/${c.id}/students`)}>
                              <GroupIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          {isAdmin && (
                            <>
                              <Tooltip title={isOwned ? 'Edit Course' : 'Access Denied: Not Your Course'}>
                                <span>
                                  <IconButton id={`edit-course-btn-${c.id}`} size="small" color="primary" disabled={!isOwned} onClick={() => navigate(`/courses/${c.id}/edit`)}>
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </span>
                              </Tooltip>

                              <Tooltip title={isOwned ? 'Delete Course' : 'Access Denied: Not Your Course'}>
                                <span>
                                  <IconButton id={`delete-course-btn-${c.id}`} size="small" color="error" disabled={!isOwned} onClick={() => handleDeleteClick(c.id, c.name || '')}>
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </span>
                              </Tooltip>
                            </>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredCourses.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                      <Typography variant="body1" color="text.secondary">
                        No courses found matching the search criteria.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            id="courses-table-pagination"
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredCourses.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        id="delete-course-dialog"
        open={Boolean(deleteId)}
        title="Delete Course Schedule"
        message={`Are you sure you want to delete ${deleteName}? Enrolled students will be permanently unenrolled and scheduling slots will be wiped.`}
        confirmText="Confirm Deletion"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteId(null)}
        severity="error"
      />
    </Box>
  );
};
