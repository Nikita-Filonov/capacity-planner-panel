import { Box } from '@mui/material';
import type { UpdateSprintRequest } from '@/entities/sprint/types';
import { BaseTextInput } from '@/shared/ui/input';
import { BaseDatePicker } from '@/shared/ui/date-picker';
import { fromApiDate, toApiDate } from '@/shared/libs/api';

type Props<Request extends UpdateSprintRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
};

export const UpdateSprintForm = <Request extends UpdateSprintRequest>(
  props: Props<Request>,
) => {
  const { request, setRequest } = props;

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
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Name'}
        value={request.name}
        onChange={onRequest('name')}
      />
      <BaseDatePicker
        sx={{ mt: 3 }}
        label={'Start date'}
        value={fromApiDate(request.startDate)}
        onChange={onStartDate}
      />
      <BaseDatePicker
        sx={{ mt: 3 }}
        label={'End date'}
        value={fromApiDate(request.endDate)}
        onChange={onEndDate}
      />
    </Box>
  );
};
