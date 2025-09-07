import { type FC, useState } from 'react';
import type { SprintId } from '@/entities/sprint/types';
import type { ProjectId } from '@/entities/project/types';
import type { ImportSprintTasksFromTrackerForUsersRequest } from '@/entities/sprint-task/types';
import { ImportSprintTasksForm } from '@/entities/sprint-task/ui';
import { useImportSprintTasksFromTrackerForUsersMutation } from '@/entities/sprint-task/api';
import { Box, Divider, Typography } from '@mui/material';
import { useValidationErrorsStore } from '@/shared/libs/api';

type Props = {
  sprintId: SprintId;
  projectId: ProjectId;
};

export const ImportSprintTasksForUsersView: FC<Props> = (props) => {
  const { sprintId, projectId } = props;
  const [request, setRequest] =
    useState<ImportSprintTasksFromTrackerForUsersRequest>({
      taskRef: '',
      sprintId,
      projectId,
    });

  const validationErrorsStore = useValidationErrorsStore();
  const importSprintTaskMutation =
    useImportSprintTasksFromTrackerForUsersMutation({
      onError: validationErrorsStore.setFromError,
      onMutate: validationErrorsStore.clearAll,
      onSuccess: () => setRequest({ ...request, taskRef: '' }),
    });

  const onImport = () => importSprintTaskMutation.mutate({ request });

  return (
    <Box sx={{ mt: 2 }}>
      <ImportSprintTasksForm
        loading={importSprintTaskMutation.isPending}
        request={request}
        onImport={onImport}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
      <Typography variant="caption" color="text.secondary">
        Distribute task among sprint users
      </Typography>
      <Divider sx={{ mt: 2 }} />
    </Box>
  );
};
