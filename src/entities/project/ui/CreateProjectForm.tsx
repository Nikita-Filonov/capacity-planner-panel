import { Box } from '@mui/material';
import { BaseTextInput } from '@/shared/ui/input';
import type { CreateProjectRequest } from '@/entities/project/types';
import type { FC } from 'react';
import { TrackerSelect } from '@/entities/tracker/ui';
import { Tracker } from '../../../shared/constants';

type Props = {
  request: CreateProjectRequest;
  setRequest: (request: CreateProjectRequest) => void;
};

export const CreateProjectForm: FC<Props> = ({ request, setRequest }) => {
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
        onChange={onRequest('name')}
      />
      <TrackerSelect
        tracker={request.tracker}
        onSelectTracker={onSelectTracker}
      />
      <BaseTextInput
        label={'Tracker project id'}
        value={request.trackerProjectId}
        onChange={onRequest('trackerProjectId')}
      />
    </Box>
  );
};
