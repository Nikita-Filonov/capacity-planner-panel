import { Box } from '@mui/material';
import type { FC } from 'react';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import { ErrorAlert } from '@/shared/ui/alert';

type Props = {
  validationErrorsStore: ValidationErrorsStore;
};

export const ValidationErrorsView: FC<Props> = ({ validationErrorsStore }) => {
  if (!validationErrorsStore.at('body')) {
    return null;
  }

  return (
    <Box sx={{ mb: 3 }}>
      <ErrorAlert>{validationErrorsStore.text('body')}</ErrorAlert>
    </Box>
  );
};
