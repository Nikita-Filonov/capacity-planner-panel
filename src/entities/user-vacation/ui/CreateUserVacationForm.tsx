import { Box } from '@mui/material';
import type {
  UpdateUserVacationRequest,
  UserVacationReason,
} from '@/entities/user-vacation/types';
import { UserVacationReasonSelect } from './UserVacationReasonSelect';
import { BaseDatePicker } from '@/shared/ui/date-picker';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import { fromApiDate, toApiDate } from '@/shared/libs/api';

type Props<Request extends UpdateUserVacationRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const CreateUserVacationForm = <
  Request extends UpdateUserVacationRequest,
>(
  props: Props<Request>,
) => {
  const { request, setRequest, validationErrorsStore } = props;

  const onRequest =
    <K extends keyof Request>(key: K) =>
    (value: Request[K]) => {
      setRequest({ ...request, [key]: value });
    };

  const onSelectReason = (reason: UserVacationReason | null) => {
    if (reason) {
      onRequest('reason')(reason);
    }
  };

  const onEndDate = (value: Date | null) => {
    const endDate = toApiDate(value);
    if (endDate) {
      onRequest('endDate')(endDate);
    }
  };

  const onStartDate = (value: Date | null) => {
    const startDate = toApiDate(value);
    if (startDate) {
      onRequest('startDate')(startDate);
    }
  };

  return (
    <Box>
      <UserVacationReasonSelect
        reason={request.reason}
        onSelectReason={onSelectReason}
      />
      <BaseDatePicker
        sx={{ mt: 3 }}
        label={'Start date'}
        value={fromApiDate(request.startDate)}
        error={validationErrorsStore.at('body.startDate')}
        onChange={onStartDate}
        helperText={validationErrorsStore.text('body.startDate')}
      />
      <BaseDatePicker
        sx={{ mt: 3 }}
        label={'End date'}
        error={validationErrorsStore.at('body.endDate')}
        value={fromApiDate(request.endDate)}
        onChange={onEndDate}
        helperText={validationErrorsStore.text('body.endDate')}
      />
    </Box>
  );
};
