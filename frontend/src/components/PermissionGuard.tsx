/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

/**
 * Route-level guard that redirects unauthenticated users to `/login`, 
 * and authorized users with incorrect roles to `/access-denied`.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading, hasRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <Box 
        id="loading-container"
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          bgcolor: 'background.default'
        }}
      >
        <CircularProgress id="loading-spinner" size={48} />
      </Box>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login but save original path
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !hasRole(allowedRoles)) {
    // Redirect to Access Denied page
    return <Navigate to="/access-denied" replace />;
  }

  return <>{children}</>;
};

interface RoleGuardProps {
  children: ReactNode;
  allowedRoles: UserRole[];
  fallback?: ReactNode;
}

/**
 * Component-level guard that renders content only if the user has one of the allowed roles.
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({ children, allowedRoles, fallback = null }) => {
  const { hasRole } = useAuth();

  if (!hasRole(allowedRoles)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

interface CanAccessProps {
  children: ReactNode;
  roles: UserRole[];
  fallback?: ReactNode;
}

/**
 * Alternative name for RoleGuard, strictly mapping to CanAccess requested component.
 */
export const CanAccess: React.FC<CanAccessProps> = ({ children, roles, fallback = null }) => {
  return <RoleGuard allowedRoles={roles} fallback={fallback}>{children}</RoleGuard>;
};
