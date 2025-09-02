import { Box } from '@mui/material';
import { BaseNumberInput, BaseTextInput } from '@/shared/ui/input';
import type { CreateRoleRequest } from '@/entities/role/types';
import type { FC } from 'react';

type Props = {
  request: CreateRoleRequest;
  setRequest: (request: CreateRoleRequest) => void;
};

export const CreateRoleForm: FC<Props> = ({ request, setRequest }) => {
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
        onChange={onRequest('name')}
      />
      <BaseNumberInput
        label={'Hours per day'}
        value={request.hoursPerDay}
        onChange={onRequest('hoursPerDay')}
      />
      <BaseNumberInput
        label={'Adjustment hours per sprint'}
        value={request.adjustmentHoursPerSprint}
        onChange={onRequest('adjustmentHoursPerSprint')}
      />
    </Box>
  );
};
