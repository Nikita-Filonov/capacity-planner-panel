import { notifyError } from '@/shared/notify';
import { HTTPError } from '@/shared/api/http';

export const handleHTTPError = (error: unknown) => {
  if (error instanceof HTTPError) {
    if (error.isSystemError) {
      return notifyError(error.systemError);
    }

    return notifyError(`HTTP ${error.status ?? ''}`);
  }

  return notifyError(error instanceof Error ? error.message : 'Unknown error');
};
