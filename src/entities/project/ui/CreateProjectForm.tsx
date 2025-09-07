import { Box } from '@mui/material';
import { BaseTextInput } from '@/shared/ui/input';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import type { CreateProjectRequest } from '@/entities/project/types';
import type { FC } from 'react';
import { TrackerSelect } from '@/entities/tracker/ui';
import { Tracker } from '@/shared/constants';

type Props = {
  request: CreateProjectRequest;
  setRequest: (request: CreateProjectRequest) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const CreateProjectForm: FC<Props> = (props) => {
  const { request, setRequest, validationErrorsStore } = props;

  const onRequest =
    <K extends keyof CreateProjectRequest>(key: K) =>
    (value: CreateProjectRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  const onSelectTracker = (tracker: Tracker | null) =>
    tracker && onRequest('tracker')(tracker);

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
      <TrackerSelect
        tracker={request.tracker}
        onSelectTracker={onSelectTracker}
      />
      <BaseTextInput
        label={'Tracker project id'}
        value={request.trackerProjectId}
        error={validationErrorsStore.at('body.trackerProjectId')}
        onChange={onRequest('trackerProjectId')}
        helperText={validationErrorsStore.text('body.trackerProjectId')}
      />
    </Box>
  );
};
