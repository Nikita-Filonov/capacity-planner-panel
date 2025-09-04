import { type FC, useState } from 'react';
import type { SprintId } from '@/entities/sprint/types';
import type { ProjectId } from '@/entities/project/types';
import type { ImportSprintTasksFromTrackerRequest } from '@/entities/sprint-task/types';
import { ImportSprintTasksForm } from '@/entities/sprint-task/ui';
import { useImportSprintTaskFromTrackerMutation } from '@/entities/sprint-task/api';
import { Box, Divider, Typography } from '@mui/material';

type Props = {
  sprintId: SprintId;
  projectId: ProjectId;
};

export const ImportSprintTasksView: FC<Props> = (props) => {
  const { sprintId, projectId } = props;
  const [request, setRequest] = useState<ImportSprintTasksFromTrackerRequest>({
    taskRef: '',
    sprintId,
    projectId,
  });
  const importSprintTaskMutation = useImportSprintTaskFromTrackerMutation({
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
      />
      <Typography variant="caption" color="text.secondary">
        Distribute task among sprint users
      </Typography>
      <Divider sx={{ mt: 2 }} />
    </Box>
  );
};
