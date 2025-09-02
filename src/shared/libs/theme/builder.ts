import { createTheme, type PaletteMode, type Theme } from '@mui/material';

export const buildTheme = (mode: PaletteMode): Theme => {
  const isDarkTheme = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      ...(isDarkTheme
        ? {
            background: { default: '#0b0f14', paper: '#12181f' },
          }
        : {}),
    },
    shape: { borderRadius: 10 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          'html, body, #root': { height: '100%' },
        },
      },
    },
  });
};
