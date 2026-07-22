/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';

interface StatCardProps {
  id: string;
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export const StatCard: React.FC<StatCardProps> = ({
  id,
  title,
  value,
  icon,
  color = 'primary',
  trend,
}) => {
  return (
    <Card
      id={id}
      sx={{
        overflow: 'visible',
        position: 'relative',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: (theme) => theme.palette.mode === 'light' 
            ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
            : '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.2)',
        },
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600, mb: 1, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {title}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>
              {value}
            </Typography>
          </Box>

          <Avatar
            id={`${id}-avatar-icon`}
            sx={{
              width: 56,
              height: 56,
              bgcolor: (theme) => `${theme.palette[color].main}15`,
              color: `${color}.main`,
              borderRadius: 3,
            }}
          >
            {icon}
          </Avatar>
        </Box>

        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 0.5 }}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: trend.isPositive ? 'success.main' : 'error.main',
                bgcolor: (theme) => trend.isPositive ? '#16a34a15' : '#ef444415',
                px: 1,
                py: 0.25,
                borderRadius: 1,
              }}
            >
              {trend.value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              since last semester
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
