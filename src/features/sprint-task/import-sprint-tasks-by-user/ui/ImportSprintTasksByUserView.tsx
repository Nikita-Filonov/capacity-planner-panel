import { type FC, useState } from 'react';
import type { ImportSprintTasksFromTrackerByUserRequest } from '@/entities/sprint-task/types';
import { ImportSprintTasksForm } from '@/entities/sprint-task/ui';
import { useImportSprintTaskFromTrackerByUserMutation } from '@/entities/sprint-task/api';

type Props = {
  userId: number;
  sprintId: number;
  projectId: number;
};

export const ImportSprintTasksByUserView: FC<Props> = (props) => {
  const { userId, sprintId, projectId } = props;
  const [request, setRequest] =
    useState<ImportSprintTasksFromTrackerByUserRequest>({
      userId,
      taskRef: '',
      sprintId,
      projectId,
    });
  const importSprintTaskMutation = useImportSprintTaskFromTrackerByUserMutation(
    {
      onSuccess: () => setRequest({ ...request, taskRef: '' }),
    },
  );

  const onImport = () => importSprintTaskMutation.mutate({ request });

  return (
    <ImportSprintTasksForm
      loading={importSprintTaskMutation.isPending}
      request={request}
      onImport={onImport}
      setRequest={setRequest}
    />
  );
};
