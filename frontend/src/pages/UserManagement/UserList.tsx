/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../../services/userService';
import { courseService } from '../../services/courseService';
import { CourseDTO, UserDTO } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { RoleBadge } from '../../components/RoleBadge';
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
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

// Icons
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

export const UserList: React.FC = () => {
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<UserDTO[]>([]);
  const [facultyCourses, setFacultyCourses] = useState<CourseDTO[]>([]);
  
  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Deletion modal states
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAllUsers();
      const sortedUsers = [...data].sort((a, b) => Number(a.id || 0) - Number(b.id || 0));
      setUsers(sortedUsers);

      if ((currentUser?.roleName || 'student') === 'faculty') {
        const assignedCourses = await courseService.getAllCourses();
        setFacultyCourses(assignedCourses);
      } else {
        setFacultyCourses([]);
      }
    } catch (err) {
      console.error(err);
      showNotification('Failed to load users database', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentUser?.roleName]);

  const handleDeleteClick = (id: string, name: string) => {
    setDeleteId(id);
    setDeleteName(name);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    try {
      await userService.deleteUser(deleteId);
      showNotification('User deleted successfully!', 'success');
      // Refresh list
      fetchUsers();
    } catch (err: any) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to delete user', 'error');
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

  // Reset page on filter changes
  useEffect(() => {
    setPage(0);
  }, [searchTerm, roleFilter]);

  const isAdminUser = (currentUser?.roleName || 'student') === 'admin';
  const isFacultyUser = (currentUser?.roleName || 'student') === 'faculty';

  const canManageUser = (u: UserDTO) => {
    if (isAdminUser) return true;
    if (!isFacultyUser) return false;
    if (String(u.id) === String(currentUser?.id)) return true;
    if ((u.roleName || 'student') === 'student') return true;
    return false;
  };

  // Filter and search logic
  const filteredUsers = users.filter((u) => {
    const fullName = `${u.firstName || ''} ${u.lastName || ''}`.trim();
    const matchesSearch =
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === 'all' || (u.roleName || 'student') === roleFilter;
    const canSeeUser = isAdminUser || !isFacultyUser || canManageUser(u);

    return matchesSearch && matchesRole && canSeeUser;
  });

  // Paginated chunk
  const paginatedUsers = filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box id="users-management-page">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>
            User Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Administrate student profiles, instructors, and system admins.
          </Typography>
        </Box>
        <Button
          id="create-user-btn"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => navigate('/users/create')}
          sx={{ height: 42, borderRadius: 2 }}
        >
          Create User
        </Button>
      </Box>

      {/* Filter and Search Panel */}
      <Card id="users-filters-card" sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={2} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                id="user-search"
                label="Search Users"
                placeholder="Search by name, username, email, department..."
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
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField
                id="user-role-filter"
                select
                label="Filter by Role"
                fullWidth
                size="small"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <MenuItem value="all">All Roles</MenuItem>
                <MenuItem value="admin">Administrators</MenuItem>
                <MenuItem value="faculty">Faculty Members</MenuItem>
                <MenuItem value="student">Students</MenuItem>
              </TextField>
            </Grid>
            {/* status filter removed — backend does not expose user status */}
          </Grid>
        </CardContent>
      </Card>

      {/* Database Results Table */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress id="table-spinner" size={40} />
        </Box>
      ) : (
        <Card id="users-table-card">
          <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
            <Table id="users-data-table" sx={{ minWidth: 650 }} aria-label="user management table">
              <TableHead>
                  <TableRow>
                    <TableCell>Full Name</TableCell>
                    <TableCell>Email Address</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Courses</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
              </TableHead>
              <TableBody>
                {paginatedUsers.map((u) => (
                  <TableRow id={`user-row-${u.id}`} key={u.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar alt={`${u.firstName} ${u.lastName}`} sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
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
                      <TableCell>{(u.courseIds || []).length}</TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                        {canManageUser(u) && (
                          <>
                            <Tooltip title="Edit Profile">
                              <IconButton
                                id={`edit-user-btn-${u.id}`}
                                size="small"
                                color="primary"
                                onClick={() => navigate(`/users/${u.id}/edit`)}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete User">
                              <IconButton
                                id={`delete-user-btn-${u.id}`}
                                size="small"
                                color="error"
                                onClick={() => handleDeleteClick(u.id, `${u.firstName || ''} ${u.lastName || ''}`)}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                      <Typography variant="body1" color="text.secondary">
                        No users found matching the filter criteria.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            id="users-table-pagination"
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredUsers.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </Card>
      )}

      {/* Delete Confirmation */}
      <ConfirmationDialog
        id="delete-user-dialog"
        open={Boolean(deleteId)}
        title="Delete User"
        message={`Are you absolutely sure you want to delete ${deleteName}? This will permanently remove their portal access and wipe out associated course enrollments.`}
        confirmText="Permanently Delete"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteId(null)}
        severity="error"
      />
    </Box>
  );
};


