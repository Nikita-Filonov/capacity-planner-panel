import { Alert, type AlertColor } from '@mui/material';
import type { FC, PropsWithChildren } from 'react';

type Props = {
  severity: AlertColor;
} & PropsWithChildren;

export const BaseAlert: FC<Props> = ({ severity, children }) => {
  return (
    <Alert severity={severity} variant="outlined">
      {children}
    </Alert>
  );
};
