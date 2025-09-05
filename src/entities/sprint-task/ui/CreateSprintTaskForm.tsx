import { Box } from '@mui/material';
import { BaseLabeledCheckbox } from '@/shared/ui/checkbox';
import { BaseNumberInput, BaseTextInput } from '@/shared/ui/input';
import type { UpdateSprintTaskRequest } from '@/entities/sprint-task/types';

type Props<Request extends UpdateSprintTaskRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
};

export const CreateSprintTaskForm = <Request extends UpdateSprintTaskRequest>(
  props: Props<Request>,
) => {
  const { request, setRequest } = props;

  const onRequest =
    <K extends keyof Request>(key: K) =>
    (value: Request[K]) => {
      setRequest({ ...request, [key]: value });
    };

  return (
    <Box>
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Key'}
        value={request.key}
        onChange={onRequest('key')}
      />
      <BaseNumberInput
        label={'Estimate'}
        value={request.estimate}
        onChange={onRequest('estimate')}
      />
      <BaseLabeledCheckbox
        label={'Important'}
        checked={request.important}
        onChange={onRequest('important')}
      />
    </Box>
  );
};
