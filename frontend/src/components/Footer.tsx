/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

export const Footer: React.FC = () => {
  return (
    <Box
      id="app-footer"
      component="footer"
      sx={{
        py: 3,
        px: { xs: 2, sm: 3 },
        mt: 'auto',
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <Typography id="footer-copyright" variant="body2" color="text.secondary">
        {'© '}
        {new Date().getFullYear()}
        {' Academia Inc. All rights reserved.'}
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Link href="#" underline="hover" variant="body2" color="text.secondary">
          Privacy Policy
        </Link>
        <Link href="#" underline="hover" variant="body2" color="text.secondary">
          Terms of Service
        </Link>
        <Link href="#" underline="hover" variant="body2" color="text.secondary">
          Help Center
        </Link>
      </Box>
    </Box>
  );
};
