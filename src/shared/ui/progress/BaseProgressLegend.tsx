import { Stack, Typography } from '@mui/material';
import type { FC } from 'react';

type LegendItem = {
  label: string;
  color?:
    'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | string;
};

type Props = {
  items: LegendItem[];
};

export const BaseProgressLegend: FC<Props> = ({ items }) => {
  return (
    <Stack direction="row" sx={{ justifyContent: 'space-between', mt: 0.75 }}>
      {items.map((item, index) => (
        <Typography key={index} color={item.color} variant="caption">
          {item.label}
        </Typography>
      ))}
    </Stack>
  );
};
