import { Box } from '@mui/material';
import type { CloneSprintTasksRequest } from '@/entities/sprint-task/types';
import { type FC, useMemo } from 'react';
import { SprintSelect } from '@/entities/sprint/ui';
import { ProjectSelect } from '@/entities/project/ui';
import { UserSelect } from '@/entities/user/ui';
import type { UserId } from '@/entities/user/types';
import type { Sprint, SprintId } from '@/entities/sprint/types';
import type { Project, ProjectId } from '@/entities/project/types';

type Props = {
  sprints: Sprint[];
  projects: Project[];
  projectId: ProjectId | null;
  setProjectId: (projectId: ProjectId | null) => void;
  request: CloneSprintTasksRequest;
  setRequest: (request: CloneSprintTasksRequest) => void;
};

export const CloneSprintTasksForm: FC<Props> = (props) => {
  const { sprints, projects, projectId, setProjectId, request, setRequest } =
    props;

  const sprint = useMemo(
    () => sprints.find((sprint) => sprint.id === request.sourceSprintId),
    [sprints, request.sourceSprintId],
  );

  const onRequest =
    <K extends keyof CloneSprintTasksRequest>(key: K) =>
    (value: CloneSprintTasksRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  const onSelectUserId = (userId: UserId | null) => {
    if (userId) {
      onRequest('sourceUserId')(userId);
    }
  };

  const onSelectSprintId = (sprintId: SprintId | null) => {
    if (sprintId) {
      onRequest('sourceUserId')(0);
      onRequest('sourceSprintId')(sprintId);
    }
  };

  const onSelectProjectId = (projectId: ProjectId | null) => {
    setProjectId(projectId);
    setRequest({ ...request, sourceSprintId: 0, sourceUserId: 0 });
  };

  return (
    <Box>
      <ProjectSelect
        projects={projects}
        projectId={projectId}
        onSelectProjectId={onSelectProjectId}
      />
      <SprintSelect
        sx={{ mt: 3 }}
        sprints={sprints}
        sprintId={request.sourceSprintId}
        disabled={!projectId}
        onSelectSprintId={onSelectSprintId}
      />
      <UserSelect
        sx={{ mt: 3 }}
        users={sprint?.users || []}
        userId={request.sourceUserId}
        disabled={!request.sourceSprintId}
        onSelectUserId={onSelectUserId}
      />
    </Box>
  );
};
