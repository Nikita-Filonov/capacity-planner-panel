import { Box } from '@mui/material';
import { BaseLabeledCheckbox } from '@/shared/ui/checkbox';
import { BaseNumberInput, BaseTextInput } from '@/shared/ui/input';
import type { UpdateSprintTaskRequest } from '@/entities/sprint-task/types';
import type { ValidationErrorsStore } from '@/shared/libs/api';

type Props<Request extends UpdateSprintTaskRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const CreateSprintTaskForm = <Request extends UpdateSprintTaskRequest>(
  props: Props<Request>,
) => {
  const { request, setRequest, validationErrorsStore } = props;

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
        error={validationErrorsStore.at('body.key')}
        onChange={onRequest('key')}
        helperText={validationErrorsStore.text('body.key')}
      />
      <BaseTextInput
        label={'Name'}
        value={request.name || ''}
        error={validationErrorsStore.at('body.name')}
        onChange={onRequest('name')}
        helperText={validationErrorsStore.text('body.name')}
      />
      <BaseNumberInput
        label={'Estimate'}
        value={request.estimate}
        error={validationErrorsStore.at('body.estimate')}
        onChange={onRequest('estimate')}
        helperText={validationErrorsStore.text('body.estimate')}
      />
      <BaseLabeledCheckbox
        label={'Important'}
        checked={request.important}
        onChange={onRequest('important')}
      />
    </Box>
  );
};
