import type { FC } from 'react';
import { BaseChip } from '@/shared/ui/chip';
import { formatTimeUnit } from '@/shared/libs/format';
import type { SprintTask } from '@/entities/sprint-task/types';

type Props = {
  sprintTask: SprintTask;
};

export const SprintTaskEstimateChip: FC<Props> = ({ sprintTask }) => {
  const label = `${sprintTask.estimate}${formatTimeUnit(sprintTask.units)}`;

  return <BaseChip label={label} color={'default'} />;
};
