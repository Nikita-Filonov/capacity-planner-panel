import React, { useMemo, useState } from 'react';
import type { PaletteMode } from '@mui/material';
import { CssBaseline, ThemeProvider as MUIThemeProvider } from '@mui/material';
import { buildTheme } from '@/shared/libs/theme';
import {
  loadFromStorage,
  saveIntoStorage,
  StorageKey,
} from '@/shared/libs/storage';
import { AppThemeContext } from './app-theme-context';

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setMode] = useState<PaletteMode>(
    loadFromStorage({ key: StorageKey.ThemeMode, fallback: 'dark' }),
  );

  const theme = useMemo(() => buildTheme(mode), [mode]);

  const toggle = () => {
    const newMode = mode === 'dark' ? 'light' : 'dark';

    setMode(newMode);
    saveIntoStorage({ key: StorageKey.ThemeMode, data: newMode });
  };

  return (
    <AppThemeContext.Provider value={{ mode, toggle }}>
      <MUIThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </AppThemeContext.Provider>
  );
};
