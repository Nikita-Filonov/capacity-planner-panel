import { SxProps, TextField, Theme } from '@mui/material';
import { FC } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  value?: string;
  error?: boolean;
  onChange: (value: string) => void;
  helperText?: string;
  placeholder?: string;
};

export const BaseTextInput: FC<Props> = (props) => {
  const { sx, label, value, error, onChange, helperText, placeholder } = props;

  return (
    <TextField
      sx={{ mt: 3, ...sx }}
      type={'text'}
      size={'small'}
      label={label}
      value={value}
      error={error}
      variant="outlined"
      onChange={(event) => onChange(event.target.value)}
      fullWidth
      helperText={helperText}
      placeholder={placeholder}
    />
  );
};
