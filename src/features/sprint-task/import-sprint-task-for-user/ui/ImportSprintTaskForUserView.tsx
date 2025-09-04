import { type FC, useState } from 'react';
import type { ImportSprintTaskFromTrackerForUserRequest } from '@/entities/sprint-task/types';
import { ImportSprintTasksForm } from '@/entities/sprint-task/ui';
import { useImportSprintTaskFromTrackerForUserMutation } from '@/entities/sprint-task/api';

type Props = {
  userId: number;
  sprintId: number;
  projectId: number;
};

export const ImportSprintTaskForUserView: FC<Props> = (props) => {
  const { userId, sprintId, projectId } = props;
  const [request, setRequest] =
    useState<ImportSprintTaskFromTrackerForUserRequest>({
      userId,
      taskRef: '',
      sprintId,
      projectId,
    });
  const importSprintTaskMutation =
    useImportSprintTaskFromTrackerForUserMutation({
      onSuccess: () => setRequest({ ...request, taskRef: '' }),
    });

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
