import { SxProps, TextField, Theme } from '@mui/material';
import { FC } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  value?: number;
  error?: boolean;
  onChange: (value: number) => void;
  helperText?: string;
  placeholder?: string;
};

export const BaseNumberInput: FC<Props> = (props) => {
  const { sx, value, label, error, onChange, helperText, placeholder } = props;

  return (
    <TextField
      sx={{ mt: 3, ...sx }}
      type={'number'}
      size={'small'}
      value={value?.toString()}
      label={label}
      error={error}
      variant="outlined"
      onChange={(event) => onChange(Number(event.target.value))}
      fullWidth
      helperText={helperText}
      placeholder={placeholder}
    />
  );
};
