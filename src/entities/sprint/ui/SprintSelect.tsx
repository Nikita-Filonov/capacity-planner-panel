import type { Sprint, SprintId } from '@/entities/sprint/types';
import { type FC, useMemo } from 'react';
import { BaseSelect } from '@/shared/ui/select';
import type { SxProps, Theme } from '@mui/material';
import { getSprintFullTitle } from '@/entities/sprint/libs';

type Props = {
  sx?: SxProps<Theme>;
  sprints: Sprint[];
  sprintId: SprintId | null;
  disabled?: boolean;
  onSelectSprintId: (sprintId: SprintId | null) => void;
};

export const SprintSelect: FC<Props> = (props) => {
  const { sx, sprints, sprintId, disabled, onSelectSprintId } = props;

  const options = useMemo(
    () => [
      { title: 'Select sprint', value: 0 },
      ...sprints.map((sprint) => ({
        title: getSprintFullTitle(sprint),
        value: sprint.id,
      })),
    ],
    [sprints],
  );

  return (
    <BaseSelect<SprintId>
      sx={sx}
      label={'Select sprint'}
      value={sprintId}
      options={options}
      disabled={disabled}
      onSelect={onSelectSprintId}
      placeholder="Select sprint"
    />
  );
};
