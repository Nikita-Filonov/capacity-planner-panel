import { type FC } from 'react';
import { BaseList } from '@/shared/ui/list';
import { SprintListItem } from './SprintListItem';
import type { Sprint } from '@/entities/sprint/types';

type Props = {
  loading: boolean;
  sprints: Sprint[];
  onOpenSprint: (sprint: Sprint) => void;
  onEditSprint: (sprint: Sprint) => void;
  onDeleteSprint: (sprint: Sprint) => void;
  onSprintDetails: (sprint: Sprint) => void;
};

export const SprintsList: FC<Props> = (props) => {
  const {
    loading,
    sprints,
    onOpenSprint,
    onEditSprint,
    onDeleteSprint,
    onSprintDetails,
  } = props;

  return (
    <BaseList entity={'sprints'} length={sprints.length} loading={loading}>
      {sprints.map((sprint, index) => (
        <SprintListItem
          key={index}
          sprint={sprint}
          onOpenSprint={onOpenSprint}
          onEditSprint={onEditSprint}
          onDeleteSprint={onDeleteSprint}
          onSprintDetails={onSprintDetails}
        />
      ))}
    </BaseList>
  );
};
