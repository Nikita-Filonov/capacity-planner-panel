import { LinearProgress, type SxProps, type Theme } from '@mui/material';
import { type FC } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  value: number;
};

export const BaseProgress: FC<Props> = ({ sx, value }) => {
  return (
    <LinearProgress
      sx={{ height: 8, borderRadius: 999, ...sx }}
      value={value > 100 ? 100 : value}
      variant="determinate"
    />
  );
};
