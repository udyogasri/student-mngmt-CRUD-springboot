/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';

// Icons
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import HomeIcon from '@mui/icons-material/Home';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="notfound-page-container"
      sx={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: 3,
      }}
    >
      <Avatar sx={{ width: 80, height: 80, bgcolor: 'warning.main', mb: 3 }}>
        <WarningAmberIcon sx={{ fontSize: '3rem', color: '#ffffff' }} />
      </Avatar>

      <Typography id="notfound-title" variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
        Page Not Found (404)
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mb: 4, lineHeight: 1.6 }}>
        The page you are looking for does not exist, has been removed, or is temporarily offline.
      </Typography>

      <Button
        id="notfound-return-btn"
        variant="contained"
        color="primary"
        startIcon={<HomeIcon />}
        onClick={() => navigate('/')}
        sx={{ px: 4, py: 1.25, borderRadius: 2 }}
      >
        Go Back Home
      </Button>
    </Box>
  );
};
