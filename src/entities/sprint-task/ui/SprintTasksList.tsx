import { BaseList } from '@/shared/ui/list';
import type { SprintTask } from '@/entities/sprint-task/types';
import type { FC } from 'react';
import { SprintTaskListItem } from './SprintTaskListItem';
import AddIcon from '@mui/icons-material/Add';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

type Props = {
  sprintTasks: SprintTask[];
  onOpenSprintTask: (task: SprintTask) => void;
  onEditSprintTask: (task: SprintTask) => void;
  onCreateSprintTask: () => void;
  onCloneSprintTasks: () => void;
  onDeleteSprintTask: (task: SprintTask) => void;
};

export const SprintTasksList: FC<Props> = (props) => {
  const {
    sprintTasks,
    onOpenSprintTask,
    onEditSprintTask,
    onCreateSprintTask,
    onCloneSprintTasks,
    onDeleteSprintTask,
  } = props;

  return (
    <BaseList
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
    >
      {sprintTasks.map((task) => (
        <SprintTaskListItem
          key={task.id}
          sprintTask={task}
          onOpenSprintTask={onOpenSprintTask}
          onEditSprintTask={onEditSprintTask}
          onDeleteSprintTask={onDeleteSprintTask}
        />
      ))}
    </BaseList>
  );
};
