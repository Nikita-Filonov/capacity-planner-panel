import { Fragment, PropsWithChildren, useEffect, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import {
  setNotifier,
  type ToastOptions,
  type ToastVariant,
} from '@/shared/notify';

type ToastState = {
  message: string;
  variant: ToastVariant;
  duration: number;
};

export const NotificationsProvider = ({ children }: PropsWithChildren) => {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    setNotifier((message: string, options?: ToastOptions) => {
      setToast({
        message,
        variant: options?.variant ?? 'error',
        duration: options?.duration ?? 4000,
      });
      setOpen(true);
    });
  }, []);

  const onClose = (_: unknown, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  return (
    <Fragment>
      {children}
      <Snackbar
        open={open}
        onClose={onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        autoHideDuration={toast?.duration}
      >
        <Alert
          onClose={onClose}
          variant={'filled'}
          severity={toast?.variant ?? 'error'}
        >
          {toast?.message}
        </Alert>
      </Snackbar>
    </Fragment>
  );
};
