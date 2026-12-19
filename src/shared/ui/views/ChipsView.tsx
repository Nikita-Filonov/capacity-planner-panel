import type { FC, PropsWithChildren } from 'react';
import { Stack } from '@mui/material';

export const ChipsView: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Stack direction="column" spacing={1} sx={{ alignItems: 'flex-start' }}>
      {children}
    </Stack>
  );
};
