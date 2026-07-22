/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createTheme, ThemeOptions } from '@mui/material/styles';
import { AppThemeType } from '../types';

// Common typography and component styles to maintain consistency
const getCommonThemeOptions = (mode: 'light' | 'dark'): ThemeOptions => ({
  typography: {
    fontFamily: [
      '"Plus Jakarta Sans"',
      '"Inter"',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 900,
      lineHeight: 1.2,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontSize: '1.875rem',
      fontWeight: 900,
      lineHeight: 1.3,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 800,
      lineHeight: 1.35,
      letterSpacing: '-0.015em',
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 800,
      lineHeight: 1.4,
      letterSpacing: '-0.015em',
    },
    h5: {
      fontSize: '1rem',
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: '-0.01em',
    },
    h6: {
      fontSize: '0.875rem',
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: '-0.01em',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: mode === 'light' ? '#334155' : '#cbd5e1', // Slate-700 / Slate-300
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: mode === 'light' ? '#475569' : '#94a3b8', // Slate-600 / Slate-400
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 16, // Modern rounded corners
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12, // rounded-xl
          padding: '10px 20px',
          boxShadow: 'none',
          fontWeight: 700,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: 'none',
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        contained: {
          fontWeight: 700,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24, // rounded-[24px] for cards
          border: mode === 'light' ? '1px solid #f1f5f9' : '1px solid #334155', // border border-slate-100/200
          boxShadow: mode === 'light' 
            ? '0 10px 15px -3px rgba(148, 163, 184, 0.06), 0 4px 6px -4px rgba(148, 163, 184, 0.04)' // elegant shadow-sm / shadow-slate-200
            : '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -4px rgba(0, 0, 0, 0.2)',
          backgroundImage: 'none',
          transition: 'all 0.2s ease-in-out',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          backgroundImage: 'none',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 24,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 800,
          fontSize: '0.675rem',
          textTransform: 'uppercase',
          letterSpacing: '0.125em',
          color: mode === 'light' ? '#64748b' : '#94a3b8',
          backgroundColor: mode === 'light' ? '#ffffff' : '#1e293b',
          borderBottom: mode === 'light' ? '1px solid #f1f5f9' : '1px solid #334155',
        },
        body: {
          borderBottom: mode === 'light' ? '1px solid #f8fafc' : '1px solid #1e293b', // divide-slate-50 style
        }
      },
    },
  },
});

export const themes: Record<AppThemeType, any> = {
  light: createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#2563eb', // Cool Blue
        light: '#60a5fa',
        dark: '#1d4ed8',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#475569',
        light: '#64748b',
        dark: '#334155',
        contrastText: '#ffffff',
      },
      background: {
        default: '#f8fafc', // Very subtle cool slate background
        paper: '#ffffff',
      },
      text: {
        primary: '#0f172a',
        secondary: '#475569',
      },
      divider: '#e2e8f0',
    },
    ...getCommonThemeOptions('light'),
  }),

  dark: createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#3b82f6', // Bright Blue
        light: '#60a5fa',
        dark: '#2563eb',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#94a3b8',
        light: '#cbd5e1',
        dark: '#64748b',
        contrastText: '#0f172a',
      },
      background: {
        default: '#0f172a', // Deep slate dark background
        paper: '#1e293b',
      },
      text: {
        primary: '#f8fafc',
        secondary: '#94a3b8',
      },
      divider: '#334155',
    },
    ...getCommonThemeOptions('dark'),
  }),

  blue: createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#0284c7', // Cyan Blue
        light: '#38bdf8',
        dark: '#0369a1',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#0f172a',
        light: '#334155',
        dark: '#020617',
        contrastText: '#ffffff',
      },
      background: {
        default: '#f0f9ff', // Light blue background
        paper: '#ffffff',
      },
      text: {
        primary: '#0c4a6e',
        secondary: '#0284c7',
      },
      divider: '#e0f2fe',
    },
    ...getCommonThemeOptions('light'),
  }),

  green: createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#16a34a', // Emerald Green
        light: '#4ade80',
        dark: '#15803d',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#3f6212',
        light: '#65a30d',
        dark: '#1a2e05',
        contrastText: '#ffffff',
      },
      background: {
        default: '#f0fdf4', // Soft mint green background
        paper: '#ffffff',
      },
      text: {
        primary: '#14532d',
        secondary: '#16a34a',
      },
      divider: '#dcfce7',
    },
    ...getCommonThemeOptions('light'),
  }),

  purple: createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#7c3aed', // Violet/Purple
        light: '#a78bfa',
        dark: '#6d28d9',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#0f172a',
        light: '#475569',
        dark: '#030712',
        contrastText: '#ffffff',
      },
      background: {
        default: '#faf5ff', // Subtle lavender background
        paper: '#ffffff',
      },
      text: {
        primary: '#581c87',
        secondary: '#7c3aed',
      },
      divider: '#f3e8ff',
    },
    ...getCommonThemeOptions('light'),
  }),
};
