import { Chip, type SxProps, type Theme } from '@mui/material';
import type { FC } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  color:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'error'
    | 'info'
    | 'success'
    | 'warning';
};

export const BaseChip: FC<Props> = ({ sx, label, color }) => {
  return (
    <Chip
      sx={sx}
      size={'small'}
      label={label}
      color={color}
      variant={'outlined'}
    />
  );
};
