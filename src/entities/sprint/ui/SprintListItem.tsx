import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';
import { BaseListItem } from '@/shared/ui/list-item';
import type { Sprint } from '@/entities/sprint/types';
import type { FC } from 'react';
import { SprintListItemMenu } from './SprintListItemMenu';
import { getSprintTitle } from '@/entities/sprint/libs';

type Props = {
  sprint: Sprint;
  onOpenSprint: (sprint: Sprint) => void;
  onEditSprint: (sprint: Sprint) => void;
  onDeleteSprint: (sprint: Sprint) => void;
  onSprintDetails: (sprint: Sprint) => void;
};

export const SprintListItem: FC<Props> = (props) => {
  const {
    sprint,
    onOpenSprint,
    onEditSprint,
    onDeleteSprint,
    onSprintDetails,
  } = props;

  const onOpen = () => onOpenSprint(sprint);

  return (
    <BaseListItem
      menu={
        <SprintListItemMenu
          sprint={sprint}
          onEditSprint={onEditSprint}
          onDeleteSprint={onDeleteSprint}
          onSprintDetails={onSprintDetails}
        />
      }
      icon={<TodayOutlinedIcon fontSize={'small'} />}
      title={getSprintTitle(sprint)}
      subtitle={`${sprint.startDate} — ${sprint.endDate}`}
      onClick={onOpen}
    />
  );
};
