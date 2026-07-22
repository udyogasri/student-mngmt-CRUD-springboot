/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';

import { PublicNavbar } from '../components/PublicNavbar';
import { PublicFooter } from '../components/PublicFooter';

// Icons
import SchoolIcon from '@mui/icons-material/School';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SpeedIcon from '@mui/icons-material/Speed';
import GroupIcon from '@mui/icons-material/Group';
import SecurityIcon from '@mui/icons-material/Security';
import DashboardIcon from '@mui/icons-material/Dashboard';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  const featureCards = [
    {
      title: 'Student Management',
      description: 'Coordinate enrollments, profiles, and academic activity from one centralized workspace.',
      icon: <GroupIcon />, 
      color: 'primary.main',
      id: 'feature-card-students',
    },
    {
      title: 'Course Management',
      description: 'Create, update, and track course rosters with a streamlined administrative experience.',
      icon: <MenuBookIcon />, 
      color: 'success.main',
      id: 'feature-card-courses',
    },
    {
      title: 'Role-Based Access',
      description: 'Ensure secure, role-aware workflows for admins, faculty, and students without compromise.',
      icon: <AdminPanelSettingsIcon />, 
      color: 'secondary.main',
      id: 'feature-card-rbac',
    },
    {
      title: 'Secure Authentication',
      description: 'Protected sign-in and account flows keep the platform reliable and user-friendly.',
      icon: <SecurityIcon />, 
      color: 'warning.main',
      id: 'feature-card-security',
    },
    {
      title: 'Dashboard Analytics',
      description: 'Monitor operations and stay on top of your institution with a clear, modern dashboard.',
      icon: <DashboardIcon />, 
      color: 'info.main',
      id: 'feature-card-analytics',
    },
  ];

  return (
    <Box id="landing-container" sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <PublicNavbar />

      <Box sx={{ flex: 1 }}>
        <Container id="landing-hero" maxWidth="lg" sx={{ py: { xs: 8, md: 12 }, display: 'flex', flexDirection: 'column', gap: { xs: 8, md: 10 } }}>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={3}>
                <Chip label="Modern Student Operations" color="primary" sx={{ alignSelf: 'flex-start', borderRadius: '999px', px: 1, py: 0.5 }} />
                <Typography id="landing-title" variant="h2" sx={{ fontWeight: 800, fontSize: { xs: '2.4rem', sm: '3.1rem', md: '4rem' }, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
                  Manage your campus with clarity and confidence.
                </Typography>
                <Typography id="landing-subtitle" variant="h6" color="text.secondary" sx={{ maxWidth: 640, lineHeight: 1.7 }}>
                  A polished, enterprise-ready platform for student records, course workflows, and secure role-based access.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button id="landing-cta-btn" variant="contained" size="large" onClick={() => navigate('/login')} sx={{ px: 4, py: 1.4, borderRadius: 2, fontWeight: 700 }}>
                    Login
                  </Button>
                  <Button id="landing-register-btn" variant="outlined" size="large" onClick={() => navigate('/register')} sx={{ px: 4, py: 1.4, borderRadius: 2, fontWeight: 700 }}>
                    Register
                  </Button>
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
                  <Typography variant="body2" color="text.secondary">✓ Fast onboarding</Typography>
                  <Typography variant="body2" color="text.secondary">✓ Secure access controls</Typography>
                  <Typography variant="body2" color="text.secondary">✓ Clean admin workflows</Typography>
                </Stack>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Card elevation={0} sx={{ borderRadius: 4, p: { xs: 2, sm: 3 }, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}><SchoolIcon /></Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight={700}>Student Portal</Typography>
                      <Typography variant="body2" color="text.secondary">Every academic workflow in one place</Typography>
                    </Box>
                  </Box>
                  <Divider />
                  <Stack spacing={2}>
                    {['Manage profiles', 'Coordinate courses', 'Track activity'].map((item) => (
                      <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1 }}>
                        <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.main' }} />
                        <Typography variant="body1">{item}</Typography>
                      </Box>
                    ))}
                  </Stack>
                  <Box sx={{ bgcolor: 'grey.50', borderRadius: 3, p: 2, mt: 1 }}>
                    <Typography variant="body2" color="text.secondary">Trusted by modern academic teams for dependable operations and a smoother experience.</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
              Why teams choose this system
            </Typography>
            <Grid id="landing-features" container spacing={3}>
              {featureCards.map((feature) => (
                <Grid key={feature.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card id={feature.id} sx={{ height: '100%', p: 1.5, borderRadius: 3, transition: 'transform 0.2s ease, box-shadow 0.2s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}>
                    <CardContent sx={{ textAlign: 'left' }}>
                      <Avatar sx={{ bgcolor: feature.color, width: 48, height: 48, mb: 2 }}>
                        {feature.icon}
                      </Avatar>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ bgcolor: 'primary.main', color: 'common.white', borderRadius: 4, p: { xs: 3, md: 4 } }}>
            <Grid container spacing={3} alignItems="center">
              <Grid size={{ xs: 12, md: 8 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  Built for efficient academic administration.
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Deliver a polished experience for teachers, students, and administrators alike.
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
                <Button variant="contained" color="secondary" onClick={() => navigate('/register')} sx={{ borderRadius: 2, fontWeight: 700 }}>
                  Create Account
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>

      <PublicFooter />
    </Box>
  );
};
