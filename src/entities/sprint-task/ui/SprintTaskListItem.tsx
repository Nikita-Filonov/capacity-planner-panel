import { Stack } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { DraggableListItem } from '@/shared/ui/list-item';
import type { SimpleUser } from '@/entities/user/types';
import type { SprintTask } from '@/entities/sprint-task/types';
import type { FC, MouseEventHandler } from 'react';
import { getSprintTaskTitle } from '@/entities/sprint-task/libs';
import { SprintTaskListItemMenu } from './SprintTaskListItemMenu';
import { SprintTaskEstimateChip } from './SprintTaskEstimateChip';
import { TrackerIcon } from '@/entities/tracker/ui';
import { openExternalURL } from '@/shared/libs/url';

type Props = {
  user: SimpleUser;
  sprintTask: SprintTask;
  onOpenSprintTask: (task: SprintTask) => void;
  onEditSprintTask: (task: SprintTask) => void;
  onDeleteSprintTask: (task: SprintTask) => void;
};

export const SprintTaskListItem: FC<Props> = (props) => {
  const {
    user,
    sprintTask,
    onOpenSprintTask,
    onEditSprintTask,
    onDeleteSprintTask,
  } = props;

  const onOpen = () => onOpenSprintTask(sprintTask);

  const onOpenURL: MouseEventHandler<SVGSVGElement> = (event) => {
    event.stopPropagation();
    openExternalURL(sprintTask.url);
  };

  return (
    <DraggableListItem
      id={sprintTask.id.toString()}
      data={{ fromRoleId: user.role.id, fromUserId: sprintTask.userId }}
      menu={
        <SprintTaskListItemMenu
          sprintTask={sprintTask}
          onEditSprintTask={onEditSprintTask}
          onDeleteSprintTask={onDeleteSprintTask}
        />
      }
      icon={<TrackerIcon tracker={sprintTask.tracker} onClick={onOpenURL} />}
      title={getSprintTaskTitle(sprintTask)}
      label={
        <Stack spacing={1} direction={'row'}>
          {sprintTask.important && (
            <StarIcon color={'warning'} fontSize={'small'} />
          )}
          <SprintTaskEstimateChip sprintTask={sprintTask} />
        </Stack>
      }
      onClick={onOpen}
    />
  );
};
