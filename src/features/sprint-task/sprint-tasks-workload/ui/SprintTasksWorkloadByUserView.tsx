import { Stack } from '@mui/material';
import type { SimpleUser } from '@/entities/user/types';
import { type FC, useState } from 'react';
import { BasePaper } from '@/shared/ui/paper';
import { UserView } from '@/entities/user/ui';
import { SprintCapacityView } from '@/entities/sprint/ui';
import { SprintTasksList } from '@/entities/sprint-task/ui';
import type { SprintTask } from '@/entities/sprint-task/types';
import { useGetSprintCapacityQuery } from '@/entities/sprint/api';
import { useGetSprintTasksQuery } from '@/entities/sprint-task/api';
import { UserDetailsModal } from '@/features/user/user-details/ui';
import { CreateSprintTaskModal } from '@/features/sprint-task/create-sprint-task/ui';
import { UpdateSprintTaskModal } from '@/features/sprint-task/update-sprint-task/ui';
import { DeleteSprintTaskModal } from '@/features/sprint-task/delete-sprint-task/ui';
import { CloneSprintTasksModal } from '@/features/sprint-task/clone-sprint-tasks/ui';
import { ImportSprintTaskForUserView } from '@/features/sprint-task/import-sprint-task-for-user/ui';

type Props = {
  user: SimpleUser;
  sprintId: number;
  projectId: number;
};

export const SprintTasksWorkloadByUserView: FC<Props> = (props) => {
  const { user, sprintId, projectId } = props;
  const [sprintTask, setSprintTask] = useState<SprintTask | null>(null);
  const [userDetailsModal, setUserDetailsModal] = useState(false);
  const [createSprintTaskModal, setCreateSprintTaskModal] = useState(false);
  const [updateSprintTaskModal, setUpdateSprintTaskModal] = useState(false);
  const [deleteSprintTaskModal, setDeleteSprintTaskModal] = useState(false);
  const [cloneSprintTasksModal, setCloneSprintTasksModal] = useState(false);

  const getSprintTasksQuery = useGetSprintTasksQuery({ sprintId });
  const getSprintCapacityQuery = useGetSprintCapacityQuery(sprintId);

  const sprintTasks = getSprintTasksQuery?.data?.tasks?.filter(
    (t) => t.userId === user.id,
  );
  const capacityByUser = getSprintCapacityQuery?.data?.sprintCapacityByUser;

  const onClone = () => setCloneSprintTasksModal(true);

  const onCreate = () => setCreateSprintTaskModal(true);

  const onUpdate = (task: SprintTask) => {
    setSprintTask(task);
    setUpdateSprintTaskModal(true);
  };

  const onDelete = (task: SprintTask) => {
    setSprintTask(task);
    setDeleteSprintTaskModal(true);
  };

  const onUserDetails = () => setUserDetailsModal(true);

  return (
    <BasePaper>
      <Stack spacing={2}>
        <UserView user={user} onUserDetails={onUserDetails} />
        {capacityByUser && capacityByUser[user.id] && (
          <SprintCapacityView capacity={capacityByUser[user.id]} />
        )}
        <ImportSprintTaskForUserView
          userId={user.id}
          sprintId={sprintId}
          projectId={projectId}
        />
        {sprintTasks && (
          <SprintTasksList
            user={user}
            sprintTasks={sprintTasks}
            onOpenSprintTask={onUpdate}
            onEditSprintTask={onUpdate}
            onCloneSprintTasks={onClone}
            onCreateSprintTask={onCreate}
            onDeleteSprintTask={onDelete}
          />
        )}
        <UserDetailsModal
          modal={userDetailsModal}
          setModal={setUserDetailsModal}
          userId={user.id}
        />
        <CreateSprintTaskModal
          userId={user.id}
          sprintId={sprintId}
          modal={createSprintTaskModal}
          setModal={setCreateSprintTaskModal}
        />
        {sprintTask && (
          <UpdateSprintTaskModal
            modal={updateSprintTaskModal}
            setModal={setUpdateSprintTaskModal}
            sprintTask={sprintTask}
          />
        )}
        {sprintTask && (
          <DeleteSprintTaskModal
            modal={deleteSprintTaskModal}
            setModal={setDeleteSprintTaskModal}
            sprintTask={sprintTask}
          />
        )}
        <CloneSprintTasksModal
          modal={cloneSprintTasksModal}
          setModal={setCloneSprintTasksModal}
          destinationUserId={user.id}
          destinationSprintId={sprintId}
        />
      </Stack>
    </BasePaper>
  );
};
