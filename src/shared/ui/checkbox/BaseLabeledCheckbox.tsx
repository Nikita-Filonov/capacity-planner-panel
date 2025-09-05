import type { ChangeEvent } from 'react';
import {
  Checkbox,
  FormControlLabel,
  type SxProps,
  type Theme,
} from '@mui/material';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  checked?: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
};

export const BaseLabeledCheckbox = (props: Props) => {
  const { sx, label, checked, onChange, disabled } = props;

  const onCheck = (_: ChangeEvent<HTMLInputElement>, checked: boolean) => {
    onChange(checked);
  };

  return (
    <FormControlLabel
      sx={{ mt: 2, ...sx }}
      label={label}
      control={
        <Checkbox checked={checked} onChange={onCheck} disabled={disabled} />
      }
    />
  );
};
