/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';

import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BookIcon from '@mui/icons-material/Book';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import LogoutIcon from '@mui/icons-material/Logout';
import SchoolIcon from '@mui/icons-material/School';

export const DRAWER_WIDTH = 260;
export const COLLAPSED_DRAWER_WIDTH = 76;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  collapsed: boolean;
  onCollapseToggle: () => void;
  onLogoutRequest: () => void;
}

interface MenuItemType {
  text: string;
  path: string;
  icon: React.ReactNode;
  allowedRoles: UserRole[];
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  open, 
  onClose, 
  collapsed, 
  onCollapseToggle,
  onLogoutRequest
}) => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  // Define dynamic menus
  const menuItems: MenuItemType[] = [
    {
      text: 'Dashboard',
      path: '/dashboard',
      icon: <DashboardIcon id="sidebar-icon-dashboard" />,
      allowedRoles: ['admin', 'faculty', 'student'],
    },
    {
      text: 'User Management',
      path: '/users',
      icon: <PeopleIcon id="sidebar-icon-users" />,
      allowedRoles: ['admin', 'faculty'],
    },
    {
      text: 'Course Management',
      path: '/courses',
      icon: <BookIcon id="sidebar-icon-courses" />,
      allowedRoles: ['admin', 'faculty'],
    },
    {
      text: 'My Courses',
      path: '/my-courses',
      icon: <SchoolIcon id="sidebar-icon-mycourses" />,
      allowedRoles: ['student'],
    },
    {
      text: 'My Profile',
      path: '/profile',
      icon: <AccountCircleIcon id="sidebar-icon-profile" />,
      allowedRoles: ['admin', 'faculty', 'student'],
    },
  ];

  // Filter items based on active roleName
  const allowedMenuItems = menuItems.filter(
    (item) => user && item.allowedRoles.includes((user.roleName || 'student') as UserRole)
  );

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Drawer Header with Logo & Collapse button (for desktop) */}
      <Box 
        id="sidebar-header"
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: collapsed && !isMobile ? 'center' : 'space-between', 
          p: 2,
          minHeight: '64px',
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}
      >
        {(!collapsed || isMobile) ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SchoolIcon id="sidebar-branding-icon" color="primary" sx={{ fontSize: '1.75rem' }} />
            <Typography id="sidebar-title" variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              Academia
            </Typography>
          </Box>
        ) : (
          <SchoolIcon id="sidebar-branding-icon-collapsed" color="primary" sx={{ fontSize: '2rem' }} />
        )}

        {!isMobile && (
          <IconButton 
            id="collapse-toggle-btn"
            onClick={onCollapseToggle}
            sx={{ 
              display: { xs: 'none', lg: 'inline-flex' },
              transform: collapsed ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s'
            }}
          >
            <ChevronLeftIcon />
          </IconButton>
        )}
      </Box>

      {/* Navigation List */}
      <List id="sidebar-menu-list" sx={{ px: 1, py: 2, flexGrow: 1 }}>
        {allowedMenuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <ListItem id={`sidebar-item-${item.text.replace(/\s+/g, '-').toLowerCase()}`} key={item.text} disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  if (isMobile) onClose();
                }}
                sx={{
                  minHeight: 48,
                  justifyContent: collapsed && !isMobile ? 'center' : 'initial',
                  px: 2.5,
                  borderRadius: 3, // Modern rounded-xl
                  bgcolor: (theme) => active ? `${theme.palette.primary.main}12` : 'transparent',
                  color: active ? 'primary.main' : 'text.primary',
                  '&:hover': {
                    bgcolor: (theme) => active ? `${theme.palette.primary.main}20` : 'action.hover',
                  },
                  transition: 'background-color 0.15s, color 0.15s',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed && !isMobile ? 'auto' : 2,
                    justifyContent: 'center',
                    color: active ? 'primary.main' : 'text.secondary',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                {(!collapsed || isMobile) && (
                  <ListItemText 
                    primary={item.text} 
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: active ? 700 : 500,
                          fontSize: '0.875rem'
                        }
                      }
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Sidebar Footer with system info */}
      <Box 
        id="sidebar-footer"
        sx={{ 
          p: 2, 
          borderTop: '1px solid', 
          borderColor: 'divider',
          textAlign: collapsed && !isMobile ? 'center' : 'left'
        }}
      >
        {(!collapsed || isMobile) ? (
          <>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Logged in as:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
              {`${user?.firstName || ''} ${user?.lastName || ''}`.trim()}
            </Typography>
          </>
        ) : (
          <Box id="sidebar-footer-version" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main', mx: 'auto' }} />
        )}

        <Divider sx={{ my: 1.25 }} />

        <Box sx={{ mt: 0.5 }}>
          <ListItemButton
            onClick={() => {
              onLogoutRequest();
              if (isMobile) onClose();
            }}
            sx={{
              minHeight: 40,
              justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
              px: 1.25,
              borderRadius: 2,
              color: 'error.main',
              '&:hover': {
                bgcolor: 'error.light',
                color: 'error.dark',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: collapsed && !isMobile ? 0 : 1,
                justifyContent: 'center',
                color: 'inherit',
              }}
            >
              <LogoutIcon id="sidebar-icon-logout" />
            </ListItemIcon>
            {(!collapsed || isMobile) && (
              <ListItemText
                primary="Logout"
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 600,
                      fontSize: '0.875rem',
                    },
                  },
                }}
              />
            )}
          </ListItemButton>
        </Box>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        id="mobile-drawer"
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: DRAWER_WIDTH,
            borderRight: '1px solid',
            borderColor: 'divider',
            backgroundImage: 'none'
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      id="desktop-drawer"
      variant="permanent"
      sx={{
        display: { xs: 'none', lg: 'block' },
        width: collapsed ? COLLAPSED_DRAWER_WIDTH : DRAWER_WIDTH,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        '& .MuiDrawer-paper': {
          width: collapsed ? COLLAPSED_DRAWER_WIDTH : DRAWER_WIDTH,
          boxSizing: 'border-box',
          borderRight: '1px solid',
          borderColor: 'divider',
          transition: (theme) => theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflowX: 'hidden',
          backgroundImage: 'none'
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};
