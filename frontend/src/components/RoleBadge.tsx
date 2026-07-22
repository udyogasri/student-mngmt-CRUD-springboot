/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Chip from '@mui/material/Chip';
import { UserRole } from '../types';

interface RoleBadgeProps {
  id?: string;
  role: UserRole;
  size?: 'small' | 'medium';
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ id, role, size = 'small' }) => {
  const getBadgeConfig = () => {
    switch (role) {
      case 'admin':
        return { label: 'Admin', color: 'error' as const };
      case 'faculty':
        return { label: 'Faculty', color: 'success' as const };
      case 'student':
        return { label: 'Student', color: 'primary' as const };
      default:
        return { label: 'Guest', color: 'default' as const };
    }
  };

  const config = getBadgeConfig();

  return (
    <Chip
      id={id}
      label={config.label}
      size={size}
      sx={{
        fontWeight: 800,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderRadius: '8px',
        fontSize: size === 'small' ? '0.65rem' : '0.75rem',
        height: size === 'small' ? 20 : 26,
        bgcolor: (theme) => {
          const mainColor = config.color === 'default' ? '#e2e8f0' : theme.palette[config.color].main;
          return `${mainColor}18`; // Subtle 10% alpha tint background
        },
        color: (theme) => {
          const darkColor = config.color === 'default' ? '#475569' : theme.palette[config.color].dark;
          return darkColor;
        },
        border: 'none',
      }}
    />
  );
};
