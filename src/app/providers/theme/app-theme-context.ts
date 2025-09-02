import type { PaletteMode } from '@mui/material';
import { createContext } from 'react';

type AppThemeContextProps = {
  mode: PaletteMode;
  toggle: () => void;
};

export const AppThemeContext = createContext<AppThemeContextProps | null>(null);
