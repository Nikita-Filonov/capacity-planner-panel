import { Box } from '@mui/material';
import { BaseNumberInput, BaseTextInput } from '@/shared/ui/input';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import type { CreateRoleRequest } from '@/entities/role/types';
import type { FC } from 'react';

type Props = {
  request: CreateRoleRequest;
  setRequest: (request: CreateRoleRequest) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const CreateRoleForm: FC<Props> = (props) => {
  const { request, setRequest, validationErrorsStore } = props;

  const onRequest =
    <K extends keyof CreateRoleRequest>(key: K) =>
    (value: CreateRoleRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  return (
    <Box>
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Name'}
        value={request.name}
        error={validationErrorsStore.at('body.name')}
        onChange={onRequest('name')}
        helperText={validationErrorsStore.text('body.name')}
      />
      <BaseNumberInput
        label={'Hours per day'}
        value={request.hoursPerDay}
        error={validationErrorsStore.at('body.hoursPerDay')}
        onChange={onRequest('hoursPerDay')}
        helperText={validationErrorsStore.text('body.hoursPerDay')}
      />
      <BaseNumberInput
        label={'Adjustment hours per sprint'}
        value={request.adjustmentHoursPerSprint}
        error={validationErrorsStore.at('body.adjustmentHoursPerSprint')}
        onChange={onRequest('adjustmentHoursPerSprint')}
        helperText={validationErrorsStore.text('body.adjustmentHoursPerSprint')}
      />
    </Box>
  );
};
