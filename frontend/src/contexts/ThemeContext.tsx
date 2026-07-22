/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppThemeType } from '../types';
import { themes } from '../themes';

interface ThemeContextType {
  themeName: AppThemeType;
  setThemeName: (theme: AppThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [themeName, setThemeNameState] = useState<AppThemeType>(() => {
    const saved = localStorage.getItem('app-theme') as AppThemeType;
    return saved && themes[saved] ? saved : 'light';
  });

  const setThemeName = (theme: AppThemeType) => {
    if (themes[theme]) {
      setThemeNameState(theme);
      localStorage.setItem('app-theme', theme);
    }
  };

  const activeTheme = themes[themeName] || themes.light;

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName }}>
      <ThemeProvider theme={activeTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useAppTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within a ThemeContextProvider');
  }
  return context;
};
