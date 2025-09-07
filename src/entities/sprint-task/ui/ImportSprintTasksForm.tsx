import { Stack } from '@mui/material';
import { BaseButton } from '@/shared/ui/button';
import { BaseTextInput } from '@/shared/ui/input';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import type { ImportSprintTasksFromTrackerForUsersRequest } from '@/entities/sprint-task/types';

type Props<Request extends ImportSprintTasksFromTrackerForUsersRequest> = {
  loading: boolean;
  request: Request;
  onImport: () => void;
  setRequest: (request: Request) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const ImportSprintTasksForm = <
  Request extends ImportSprintTasksFromTrackerForUsersRequest,
>(
  props: Props<Request>,
) => {
  const { loading, request, onImport, setRequest, validationErrorsStore } =
    props;

  const onRequest =
    <K extends keyof Request>(key: K) =>
    (value: Request[K]) => {
      setRequest({ ...request, [key]: value });
    };

  return (
    <Stack spacing={1.5} direction={'row'}>
      <BaseTextInput
        label={'Task reference'}
        value={request.taskRef}
        error={validationErrorsStore.at('body.taskRef')}
        onChange={onRequest('taskRef')}
        helperText={validationErrorsStore.text('body.taskRef')}
        placeholder={'Task key or URL (e.g. TASK-1111)'}
      />
      <BaseButton
        sx={(theme) => ({ height: theme.spacing(5) })}
        loading={loading}
        onClick={onImport}
        disabled={request.taskRef.length === 0}
      >
        Import
      </BaseButton>
    </Stack>
  );
};
