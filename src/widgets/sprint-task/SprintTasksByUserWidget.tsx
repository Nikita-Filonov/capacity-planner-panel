import { type FC } from 'react';
import { SprintTasksWorkloadByUserView } from '@/features/sprint-task/sprint-tasks-workload/ui';
import { Grid } from '@mui/material';
import { SprintTasksByUserView } from '@/features/sprint-task/sprint-tasks-by-user/ui';
import { useGetSprintQuery } from '@/entities/sprint/api';
import { useGetSprintTasksQuery } from '@/entities/sprint-task/api';

type Props = {
  sprintId: number;
  projectId: number;
};

export const SprintTasksByUserWidget: FC<Props> = (props) => {
  const { sprintId, projectId } = props;
  const getSprintQuery = useGetSprintQuery(sprintId);
  const getSprintTasksQuery = useGetSprintTasksQuery({ sprintId });

  const sprint = getSprintQuery?.data?.sprint;

  return (
    <SprintTasksByUserView
      loading={getSprintTasksQuery.isPending}
      sprintId={sprintId}
      projectId={projectId}
      onRefresh={getSprintTasksQuery.refetch}
      onRefreshLoading={getSprintTasksQuery.isFetching}
    >
      <Grid sx={{ mt: 2 }} spacing={2} container>
        {sprint?.users.map((user, index) => (
          <Grid key={index} size={{ md: 4, sm: 12 }}>
            <SprintTasksWorkloadByUserView
              user={user}
              sprintId={sprint.id}
              projectId={projectId}
            />
          </Grid>
        ))}
      </Grid>
    </SprintTasksByUserView>
  );
};
