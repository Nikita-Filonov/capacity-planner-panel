import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Theme,
} from '@mui/material';
import { SxProps } from '@mui/system';
import { ReactNode, useId } from 'react';

export interface SelectOption<Value extends string | number> {
  title: string;
  value: Value | null;
  content?: ReactNode;
}

type BaseSelectProps<Value extends string | number> = {
  sx?: SxProps<Theme>;
  label: string;
  value: Value | null;
  options: SelectOption<Value>[];
  onSelect: (value: Value | null) => void;
  disabled?: boolean;
  placeholder?: string;
};

export const BaseSelect = <Value extends string | number>(
  props: BaseSelectProps<Value>,
) => {
  const { sx, label, value, options, onSelect, disabled, placeholder } = props;
  const labelId = useId();

  const onChange = (event: SelectChangeEvent<Value>) => {
    const raw = event.target.value;
    onSelect(raw === '' ? null : (raw as Value));
  };

  const renderValue = (selected: Value) => {
    if (selected === '' || selected == null) {
      return placeholder ?? '';
    }

    const option = options.find((option) => (option.value ?? '') === selected);
    return option?.content ?? option?.title ?? '';
  };

  return (
    <FormControl sx={sx} size="small" fullWidth>
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select
        labelId={labelId}
        label={label}
        value={value ?? ''}
        disabled={disabled}
        onChange={onChange}
        renderValue={renderValue}
      >
        {options.map((option) => (
          <MenuItem
            key={String(option.value ?? '__null__')}
            value={option.value ?? ''}
          >
            {option.content ?? option.title}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
