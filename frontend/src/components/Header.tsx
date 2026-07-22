/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAppTheme } from '../contexts/ThemeContext';
import { AppThemeType } from '../types';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';

// Icons
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PaletteIcon from '@mui/icons-material/Palette';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface HeaderProps {
  onSidebarToggle: () => void;
  onLogoutRequest: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSidebarToggle, onLogoutRequest }) => {
  const { user } = useAuth();
  const { themeName, setThemeName } = useAppTheme();

  // Anchor states for menus
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const [anchorElTheme, setAnchorElTheme] = useState<null | HTMLElement>(null);
  const [anchorElNotif, setAnchorElNotif] = useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleOpenThemeMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElTheme(event.currentTarget);
  };

  const handleCloseThemeMenu = () => {
    setAnchorElTheme(null);
  };

  const handleOpenNotifMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNotif(event.currentTarget);
  };

  const handleCloseNotifMenu = () => {
    setAnchorElNotif(null);
  };

  const handleThemeChange = (newTheme: AppThemeType) => {
    setThemeName(newTheme);
    handleCloseThemeMenu();
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    onLogoutRequest();
  };

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'faculty':
        return 'Faculty Member';
      case 'student':
        return 'Student';
      default:
        return 'Guest';
    }
  };

  const notifications: Array<{ id: number; text: string; time: string }> = [];

  return (
    <AppBar 
      id="app-bar"
      position="sticky" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: 'background.paper',
        color: 'text.primary',
        boxShadow: (theme) => theme.palette.mode === 'light' 
          ? '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
          : '0 1px 3px 0 rgba(0, 0, 0, 0.2)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar id="app-toolbar" sx={{ minHeight: '64px', px: { xs: 2, sm: 3 } }}>
        {/* Toggle Sidebar Icon */}
        <IconButton
          id="sidebar-toggle-btn"
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onSidebarToggle}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Branding Title */}
        <Typography
          id="header-app-title"
          variant="h4"
          noWrap
          component="div"
          sx={{ 
            fontWeight: 700, 
            background: (theme) => `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.light || theme.palette.primary.main})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
            flexGrow: 1,
            cursor: 'default'
          }}
        >
          Student Portal
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
          {/* Quick theme toggler for light/dark or full selector */}
          <Tooltip title="Switch Themes">
            <IconButton id="theme-selector-btn" color="inherit" onClick={handleOpenThemeMenu}>
              <PaletteIcon />
            </IconButton>
          </Tooltip>

          {/* Notifications Placeholder */}
          <Tooltip title="Notifications">
            <IconButton id="notifications-btn" color="inherit" onClick={handleOpenNotifMenu}>
              <Badge badgeContent={notifications.length} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Divider orientation="vertical" variant="middle" flexItem sx={{ mx: 0.5 }} />

          {/* User Profile Info and Dropdown */}
          {user && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Tooltip title="Profile Account">
                <Box
                  id="profile-dropdown-trigger"
                  onClick={handleOpenUserMenu}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    cursor: 'pointer',
                    borderRadius: 100,
                    p: '4px 12px 4px 6px',
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                    transition: 'background-color 0.2s',
                  }}
                >
                  <Avatar
                    id="user-avatar-small"
                    alt={`${user.firstName || ''} ${user.lastName || ''}`.trim()}
                    sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem', fontWeight: 'bold' }}
                  >
                    {(user.firstName || '').charAt(0)}{(user.lastName || '').charAt(0)}
                  </Avatar>
                  <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
                    <Typography id="user-fullname-small" variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                      {`${user.firstName || ''} ${user.lastName || ''}`.trim()}
                    </Typography>
                    <Typography id="user-role-small" variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.1 }}>
                      {getRoleLabel(user.roleName)}
                    </Typography>
                  </Box>
                </Box>
              </Tooltip>
            </Box>
          )}
        </Box>

        {/* Theme Palette Menu */}
        <Menu
          id="theme-menu"
          anchorEl={anchorElTheme}
          open={Boolean(anchorElTheme)}
          onClose={handleCloseThemeMenu}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{
            paper: {
              sx: { mt: 1, width: 220, px: 1, py: 1, borderRadius: 3 }
            }
          }}
        >
          <Typography id="theme-menu-title" variant="overline" sx={{ px: 2, display: 'block', fontWeight: 700, color: 'text.secondary' }}>
            Choose Theme Mode
          </Typography>
          <Divider sx={{ my: 0.5 }} />
          
          <MenuItem id="theme-option-light" onClick={() => handleThemeChange('light')} selected={themeName === 'light'} sx={{ borderRadius: 2 }}>
            <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#2563eb', mr: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: themeName === 'light' ? 600 : 400 }}>Light Blue</Typography>
          </MenuItem>
          
          <MenuItem id="theme-option-dark" onClick={() => handleThemeChange('dark')} selected={themeName === 'dark'} sx={{ borderRadius: 2 }}>
            <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#1e293b', border: '1px solid #334155', mr: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: themeName === 'dark' ? 600 : 400 }}>Dark Slate</Typography>
          </MenuItem>
          
          <MenuItem id="theme-option-blue" onClick={() => handleThemeChange('blue')} selected={themeName === 'blue'} sx={{ borderRadius: 2 }}>
            <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#0284c7', mr: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: themeName === 'blue' ? 600 : 400 }}>Aqua Blue</Typography>
          </MenuItem>
          
          <MenuItem id="theme-option-green" onClick={() => handleThemeChange('green')} selected={themeName === 'green'} sx={{ borderRadius: 2 }}>
            <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#16a34a', mr: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: themeName === 'green' ? 600 : 400 }}>Mint Green</Typography>
          </MenuItem>
          
          <MenuItem id="theme-option-purple" onClick={() => handleThemeChange('purple')} selected={themeName === 'purple'} sx={{ borderRadius: 2 }}>
            <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#7c3aed', mr: 2 }} />
            <Typography variant="body2" sx={{ fontWeight: themeName === 'purple' ? 600 : 400 }}>Royal Purple</Typography>
          </MenuItem>
        </Menu>

        {/* Notifications Dropdown Menu */}
        <Menu
          id="notifications-menu"
          anchorEl={anchorElNotif}
          open={Boolean(anchorElNotif)}
          onClose={handleCloseNotifMenu}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{
            paper: {
              sx: { mt: 1, width: 300, py: 1, px: 0.5, borderRadius: 3 }
            }
          }}
        >
          <Box sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography id="notif-menu-title" variant="subtitle2" sx={{ fontWeight: 700 }}>Notifications</Typography>
            <Chip label="New" size="small" color="primary" sx={{ height: 18, fontSize: '0.625rem', fontWeight: 'bold' }} />
          </Box>
          <Divider sx={{ my: 0.5 }} />
          {notifications.map((n) => (
            <MenuItem id={`notif-item-${n.id}`} key={n.id} onClick={handleCloseNotifMenu} sx={{ py: 1, borderRadius: 2, whiteSpace: 'normal' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="body2" color="text.primary" sx={{ lineHeight: 1.3 }}>
                  {n.text}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {n.time}
                </Typography>
              </Box>
            </MenuItem>
          ))}
          {notifications.length === 0 && (
            <Box sx={{ px: 2, py: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">No new notifications</Typography>
            </Box>
          )}
        </Menu>

        {/* User Dropdown Menu */}
        <Menu
          id="user-menu"
          anchorEl={anchorElUser}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{
            paper: {
              sx: { mt: 1, width: 240, p: 0.5, borderRadius: 3 }
            }
          }}
        >
          {user && (
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography id="menu-user-name" variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
                {`${user.firstName || ''} ${user.lastName || ''}`.trim()}
              </Typography>
              <Typography id="menu-user-email" variant="body2" color="text.secondary" sx={{ mb: 1, wordBreak: 'break-all' }}>
                {user.email}
              </Typography>
              <Chip
                id="menu-user-role-badge"
                label={(user.roleName || 'student').toUpperCase()}
                size="small"
                color={user.roleName === 'admin' ? 'error' : user.roleName === 'faculty' ? 'success' : 'primary'}
                sx={{ fontWeight: 'bold', fontSize: '0.7rem', height: 20 }}
              />
            </Box>
          )}
          <Divider sx={{ my: 0.5 }} />
          <MenuItem 
            id="menu-item-profile"
            onClick={() => {
              handleCloseUserMenu();
              navigate('/profile');
            }}
            sx={{ borderRadius: 2 }}
          >
            <ListItemIcon>
              <AccountCircleIcon fontSize="small" />
            </ListItemIcon>
            My Profile
          </MenuItem>
          <Divider sx={{ my: 0.5 }} />
          <MenuItem id="menu-item-logout" onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main' }}>
            <ListItemIcon sx={{ color: 'error.main' }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            Log Out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
