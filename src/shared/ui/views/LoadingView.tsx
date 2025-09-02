import { FC } from 'react';
import { Box, CircularProgress, type SxProps, type Theme } from '@mui/material';

type Props = {
  sx: SxProps<Theme>;
};

export const LoadingView: FC<Props> = ({ sx }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...sx,
      }}
    >
      <CircularProgress />
    </Box>
  );
};
