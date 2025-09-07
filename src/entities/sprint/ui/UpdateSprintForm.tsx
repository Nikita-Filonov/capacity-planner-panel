import { Box } from '@mui/material';
import type { UpdateSprintRequest } from '@/entities/sprint/types';
import { BaseTextInput } from '@/shared/ui/input';
import { BaseDatePicker } from '@/shared/ui/date-picker';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import { fromApiDate, toApiDate } from '@/shared/libs/api';
import { ValidationErrorsView } from '@/shared/ui/views';

type Props<Request extends UpdateSprintRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const UpdateSprintForm = <Request extends UpdateSprintRequest>(
  props: Props<Request>,
) => {
  const { request, setRequest, validationErrorsStore } = props;

  const onRequest =
    <K extends keyof UpdateSprintRequest>(key: K) =>
    (value: UpdateSprintRequest[K]) => {
      setRequest({ ...request, [key]: value });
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
      <ValidationErrorsView validationErrorsStore={validationErrorsStore} />
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Name'}
        value={request.name}
        error={validationErrorsStore.at('body.name')}
        onChange={onRequest('name')}
        helperText={validationErrorsStore.text('body.name')}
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
        value={fromApiDate(request.endDate)}
        error={validationErrorsStore.at('body.endDate')}
        onChange={onEndDate}
        helperText={validationErrorsStore.text('body.endDate')}
      />
    </Box>
  );
};
