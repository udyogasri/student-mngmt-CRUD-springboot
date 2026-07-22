/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SchoolIcon from '@mui/icons-material/School';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

export const PublicNavbar: React.FC = () => {
  const theme = useTheme();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const renderLinks = (onClick?: () => void) => (
    <Stack direction={isMobile ? 'column' : 'row'} spacing={isMobile ? 0 : 1.5} sx={{ alignItems: isMobile ? 'stretch' : 'center' }}>
      {navLinks.map((link) => {
        const active = location.pathname === link.to;

        return (
          <Button
            key={link.to}
            component={RouterLink}
            to={link.to}
            onClick={onClick}
            color={active ? 'primary' : 'inherit'}
            variant={active ? 'contained' : 'text'}
            sx={{
              borderRadius: 999,
              px: 2,
              py: 0.8,
              fontWeight: 600,
              textTransform: 'none',
              justifyContent: isMobile ? 'flex-start' : 'center',
            }}
          >
            {link.label}
          </Button>
        );
      })}
    </Stack>
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3, lg: 4 }, py: 0.5 }}>
        <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5, bgcolor: 'primary.main', color: 'common.white', borderRadius: '50%', width: 40, height: 40 }}>
            <SchoolIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              Student Portal
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Student Management System
            </Typography>
          </Box>
        </Box>

        {isMobile ? (
          <>
            <IconButton edge="end" color="inherit" aria-label="open navigation menu" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
              <Box sx={{ width: 260, p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" fontWeight={700}>Navigate</Typography>
                  <IconButton onClick={() => setDrawerOpen(false)} aria-label="close navigation menu">
                    <CloseIcon />
                  </IconButton>
                </Box>
                <List disablePadding>
                  {navLinks.map((link) => {
                    const active = location.pathname === link.to;
                    return (
                      <ListItem key={link.to} disablePadding>
                        <ListItemButton component={RouterLink} to={link.to} onClick={() => setDrawerOpen(false)} selected={active}>
                          <ListItemText primary={link.label} />
                        </ListItemButton>
                      </ListItem>
                    );
                  })}
                </List>
              </Box>
            </Drawer>
          </>
        ) : (
          renderLinks()
        )}
      </Toolbar>
    </AppBar>
  );
};
