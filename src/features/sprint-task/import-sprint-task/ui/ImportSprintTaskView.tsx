import { type FC, useState } from 'react';
import type { ImportSprintTaskFromTrackerRequest } from '@/entities/sprint-task/types';
import { BaseButton } from '@/shared/ui/button';
import { BaseTextInput } from '@/shared/ui/input';
import { Stack } from '@mui/material';
import { useImportSprintTaskFromTrackerMutation } from '@/entities/sprint-task/api';

type Props = {
  userId: number;
  sprintId: number;
  projectId: number;
};

export const ImportSprintTaskView: FC<Props> = (props) => {
  const { userId, sprintId, projectId } = props;
  const [request, setRequest] = useState<ImportSprintTaskFromTrackerRequest>({
    userId,
    taskRef: '',
    sprintId,
    projectId,
  });
  const importSprintTaskFromTrackerMutation =
    useImportSprintTaskFromTrackerMutation({
      onSuccess: () => setRequest({ ...request, taskRef: '' }),
    });

  const onTaskRef = (taskRef: string) => setRequest({ ...request, taskRef });

  const onImport = () => {
    importSprintTaskFromTrackerMutation.mutate({ request });
  };

  return (
    <Stack spacing={1.5} direction={'row'}>
      <BaseTextInput
        label={'Task reference'}
        value={request.taskRef}
        onChange={onTaskRef}
        placeholder={'Task key or URL (e.g. TASK-1111)'}
      />
      <BaseButton
        loading={importSprintTaskFromTrackerMutation.isPending}
        onClick={onImport}
        disabled={request.taskRef.length === 0}
      >
        Import
      </BaseButton>
    </Stack>
  );
};
