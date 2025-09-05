import type { SxProps, Theme } from '@mui/material';

export const flatSx = (v?: SxProps<Theme>) =>
  v ? (Array.isArray(v) ? v : [v]) : [];
