import {
  BaseMenu,
  CopyMenuItem,
  DeleteMenuItem,
  EditMenuItem,
  ImportantMenuItem,
  OpenMenuItem,
} from '@/shared/ui/menu';
import { type FC, useState } from 'react';
import { openExternalURL } from '@/shared/libs/url';
import type { SprintTask } from '@/entities/sprint-task/types';
import { useUpdateSprintTaskMutation } from '@/entities/sprint-task/api';

type Props = {
  sprintTask: SprintTask;
  onEditSprintTask: (task: SprintTask) => void;
  onDeleteSprintTask: (task: SprintTask) => void;
};

export const SprintTaskListItemMenu: FC<Props> = (props) => {
  const { sprintTask, onEditSprintTask, onDeleteSprintTask } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const updateSprintTaskMutation = useUpdateSprintTaskMutation();

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    onEditSprintTask(sprintTask);
  };

  const onDelete = () => {
    onClose();
    onDeleteSprintTask(sprintTask);
  };

  const onCopyURL = async () => {
    onClose();
    await navigator.clipboard.writeText(sprintTask.url);
  };

  const onOpenURL = () => {
    onClose();
    openExternalURL(sprintTask.url);
  };

  const onImportant = () => {
    onClose();
    updateSprintTaskMutation.mutate({
      id: sprintTask.id,
      request: { important: !sprintTask.important },
      sprintId: sprintTask.sprintId,
    });
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <CopyMenuItem entity={'tracker URL'} onClick={onCopyURL} />
      <OpenMenuItem entity={'tracker URL'} onClick={onOpenURL} />
      <ImportantMenuItem onClick={onImportant} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
    </BaseMenu>
  );
};
