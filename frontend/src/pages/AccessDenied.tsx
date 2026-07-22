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
import ShieldAlertIcon from '@mui/icons-material/AdminPanelSettings';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export const AccessDenied: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="unauthorized-page-container"
      sx={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: 3,
      }}
    >
      <Avatar sx={{ width: 80, height: 80, bgcolor: 'error.main', mb: 3 }}>
        <ShieldAlertIcon sx={{ fontSize: '3rem', color: '#ffffff' }} />
      </Avatar>

      <Typography id="unauthorized-title" variant="h2" sx={{ fontWeight: 800, mb: 1, color: 'error.main' }}>
        Access Denied (403)
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mb: 4, lineHeight: 1.6 }}>
        Your account role lacks the required administrative credentials to access this system resource. If you believe this is a mistake, please contact your Academic Registrar.
      </Typography>

      <Button
        id="unauthorized-return-btn"
        variant="contained"
        color="primary"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/dashboard')}
        sx={{ px: 4, py: 1.25, borderRadius: 2 }}
      >
        Return to Dashboard
      </Button>
    </Box>
  );
};
