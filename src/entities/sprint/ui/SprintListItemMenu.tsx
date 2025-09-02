import {
  BaseMenu,
  DeleteMenuItem,
  DetailsMenuItem,
  EditMenuItem,
} from '@/shared/ui/menu';
import { type FC, useState } from 'react';
import type { Sprint } from '@/entities/sprint/types';

type Props = {
  sprint: Sprint;
  onEditSprint: (sprint: Sprint) => void;
  onDeleteSprint: (sprint: Sprint) => void;
  onSprintDetails: (sprint: Sprint) => void;
};

export const SprintListItemMenu: FC<Props> = (props) => {
  const { sprint, onEditSprint, onDeleteSprint, onSprintDetails } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    onEditSprint(sprint);
  };

  const onDelete = () => {
    onClose();
    onDeleteSprint(sprint);
  };

  const onDetails = () => {
    onClose();
    onSprintDetails(sprint);
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <DetailsMenuItem onClick={onDetails} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
    </BaseMenu>
  );
};
