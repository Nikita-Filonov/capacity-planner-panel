import { DroppableList } from '@/shared/ui/list';
import type { SimpleUser } from '@/entities/user/types';
import type { SprintTask } from '@/entities/sprint-task/types';
import type { FC } from 'react';
import { SprintTaskListItem } from './SprintTaskListItem';
import AddIcon from '@mui/icons-material/Add';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useDndContext } from '@dnd-kit/core';

type Props = {
  user: SimpleUser;
  sprintTasks: SprintTask[];
  onOpenSprintTask: (task: SprintTask) => void;
  onEditSprintTask: (task: SprintTask) => void;
  onCreateSprintTask: () => void;
  onCloneSprintTasks: () => void;
  onDeleteSprintTask: (task: SprintTask) => void;
};

export const SprintTasksList: FC<Props> = (props) => {
  const {
    user,
    sprintTasks,
    onOpenSprintTask,
    onEditSprintTask,
    onCreateSprintTask,
    onCloneSprintTasks,
    onDeleteSprintTask,
  } = props;
  const { active } = useDndContext();
  const activeRoleId = Number(active?.data?.current?.fromRoleId);
  const dropDisabled = !!activeRoleId && activeRoleId !== user.role.id;

  return (
    <DroppableList
      title={'Tasks'}
      entity={'sprint tasks'}
      length={sprintTasks.length}
      actions={[
        {
          icon: <ContentCopyIcon fontSize={'small'} />,
          onClick: onCloneSprintTasks,
        },
        { icon: <AddIcon fontSize={'small'} />, onClick: onCreateSprintTask },
      ]}
      droppableId={user.id.toString()}
      dropDisabled={dropDisabled}
    >
      {sprintTasks.map((task) => (
        <SprintTaskListItem
          key={task.id}
          user={user}
          sprintTask={task}
          onOpenSprintTask={onOpenSprintTask}
          onEditSprintTask={onEditSprintTask}
          onDeleteSprintTask={onDeleteSprintTask}
        />
      ))}
    </DroppableList>
  );
};
