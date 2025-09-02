import { Checkbox } from '@mui/material';
import type { FC } from 'react';

type Props = {
  selected: boolean;
  onSelect: (selected: boolean) => void;
};

export const BaseListItemCheckbox: FC<Props> = ({ selected, onSelect }) => {
  return (
    <Checkbox
      edge="start"
      size="small"
      checked={selected}
      onChange={(_, selected) => onSelect(selected)}
      tabIndex={-1}
      disableRipple
    />
  );
};
