/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Header } from './Header';
import { Sidebar, DRAWER_WIDTH, COLLAPSED_DRAWER_WIDTH } from './Sidebar';
import { Footer } from './Footer';
import { LogoutConfirmationDialog } from './LogoutConfirmationDialog';

import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const { isAuthenticated, logout } = useAuth();

  // Mobile drawer open state
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  // Desktop collapsed sidebar state
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem('sms_sidebar_collapsed') === 'true';
  });

  const handleSidebarToggle = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      const newCollapsed = !collapsed;
      setCollapsed(newCollapsed);
      localStorage.setItem('sms_sidebar_collapsed', String(newCollapsed));
    }
  };

  const handleMobileClose = () => {
    setMobileOpen(false);
  };

  const protectedPrefixes = useMemo(
    () => ['/dashboard', '/profile', '/my-courses', '/courses', '/users', '/access-denied'],
    []
  );

  const isProtectedRoute = useCallback(
    (path: string) => protectedPrefixes.some((prefix) => path.startsWith(prefix)),
    [protectedPrefixes]
  );

  const pendingBackNavigationRef = useRef<{ oldURL: string; newURL: string } | null>(null);
  const isRestoringNavigationRef = useRef(false);
  const isBackNavigationRef = useRef(false);

  const handleCollapseToggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    localStorage.setItem('sms_sidebar_collapsed', String(newCollapsed));
  };

  const handleConfirmLogout = () => {
    logout();
    setConfirmLogoutOpen(false);
    pendingBackNavigationRef.current = null;
    isBackNavigationRef.current = false;
    navigate('/login', { replace: true });
  };

  const handleConfirmLogoutNavigateHome = () => {
    logout();
    setConfirmLogoutOpen(false);
    pendingBackNavigationRef.current = null;
    isBackNavigationRef.current = false;
    navigate('/', { replace: true });
  };

  const handleCancelLogout = () => {
    const pendingNavigation = pendingBackNavigationRef.current;
    setConfirmLogoutOpen(false);
    isBackNavigationRef.current = false;

    if (!pendingNavigation) {
      return;
    }

    pendingBackNavigationRef.current = null;
    isRestoringNavigationRef.current = true;
    window.history.replaceState(null, '', pendingNavigation.oldURL);
    window.dispatchEvent(
      new HashChangeEvent('hashchange', {
        oldURL: pendingNavigation.newURL,
        newURL: pendingNavigation.oldURL,
      })
    );
  };

  const handleRequestLogout = () => {
    isBackNavigationRef.current = false;
    setConfirmLogoutOpen(true);
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setConfirmLogoutOpen(false);
      pendingBackNavigationRef.current = null;
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const getHashPath = (hash: string) => {
      const raw = hash.startsWith('#') ? hash.slice(1) : hash;
      return raw || '/';
    };

    const handleHashChange = (event: HashChangeEvent) => {
      console.log('[PageLayout] hashchange fired', {
        oldURL: event.oldURL,
        newURL: event.newURL,
        isAuthenticated,
      });

      if (isRestoringNavigationRef.current) {
        isRestoringNavigationRef.current = false;
        console.log('[PageLayout] skipping hashchange because navigation is being restored');
        return;
      }

      const oldHash = new URL(event.oldURL).hash || '#/';
      const newHash = new URL(event.newURL).hash || '#/';
      const oldPath = getHashPath(oldHash);
      const newPath = getHashPath(newHash);

      console.log('[PageLayout] route transition', {
        oldPath,
        newPath,
        oldHash,
        newHash,
        isProtectedOld: isProtectedRoute(oldPath),
        isProtectedNew: isProtectedRoute(newPath),
      });

      if (!isAuthenticated || !isProtectedRoute(oldPath) || isProtectedRoute(newPath)) {
        console.log('[PageLayout] hashchange ignored by guard', {
          reason: !isAuthenticated ? 'not authenticated' : !isProtectedRoute(oldPath) ? 'old route is not protected' : 'new route is already protected',
        });
        return;
      }

      pendingBackNavigationRef.current = {
        oldURL: event.oldURL,
        newURL: event.newURL,
      };
      isBackNavigationRef.current = true;
      console.log('[PageLayout] opening logout dialog');
      setConfirmLogoutOpen(true);
    };

    console.log('[PageLayout] hashchange listener registered', {
      isAuthenticated,
      currentHash: window.location.hash,
    });
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      console.log('[PageLayout] hashchange listener removed');
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isAuthenticated, isProtectedRoute]);

  // Determine current margin-left for main content on desktop
  const currentSidebarWidth = collapsed ? COLLAPSED_DRAWER_WIDTH : DRAWER_WIDTH;

  return (
    <Box id="root-layout-wrapper" sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: 'background.default' }}>
      {/* Sticky Header */}
<Header onSidebarToggle={handleSidebarToggle} onLogoutRequest={handleRequestLogout} />

      <LogoutConfirmationDialog
        open={confirmLogoutOpen}
        onClose={handleCancelLogout}
        onConfirm={isBackNavigationRef.current ? handleConfirmLogoutNavigateHome : handleConfirmLogout}
      />

      <Box sx={{ display: 'flex', flex: 1 }}>
        {/* Dynamic Sidebar (Desktop Permanent, Mobile Drawer) */}
        <Sidebar
          open={mobileOpen}
          onClose={handleMobileClose}
          collapsed={collapsed}
          onCollapseToggle={handleCollapseToggle}
          onLogoutRequest={handleRequestLogout}
        />

        {/* Main Content Pane */}
        <Box
          id="main-content-pane"
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: 'calc(100vh - 64px)',
            width: { lg: `calc(100% - ${currentSidebarWidth}px)` },
            ml: { lg: 0 }, // Handled automatically by Flexbox since Sidebar is in the flex flow
            transition: (theme) => theme.transitions.create(['width', 'margin'], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          }}
        >
          {/* Main Inner Container */}
          <Box
            id="main-inner-container"
            sx={{
              flex: 1,
              p: { xs: 2, sm: 3, md: 4 },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Smooth Animation wrapper for page content */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
            >
              {children}
            </motion.div>
          </Box>

          {/* Persistent Footer */}
          <Footer />
        </Box>
      </Box>
    </Box>
  );
};
