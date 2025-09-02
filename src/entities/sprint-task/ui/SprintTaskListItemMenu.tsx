import {
  BaseMenu,
  CopyMenuItem,
  DeleteMenuItem,
  EditMenuItem,
  OpenMenuItem,
} from '@/shared/ui/menu';
import { type FC, useState } from 'react';
import type { SprintTask } from '@/entities/sprint-task/types';
import { openExternalURL } from '../../../shared/libs/url';

type Props = {
  sprintTask: SprintTask;
  onEditSprintTask: (task: SprintTask) => void;
  onDeleteSprintTask: (task: SprintTask) => void;
};

export const SprintTaskListItemMenu: FC<Props> = (props) => {
  const { sprintTask, onEditSprintTask, onDeleteSprintTask } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);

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

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <CopyMenuItem entity={'tracker URL'} onClick={onCopyURL} />
      <OpenMenuItem entity={'tracker URL'} onClick={onOpenURL} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
    </BaseMenu>
  );
};
