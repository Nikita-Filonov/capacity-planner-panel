import { SxProps, TextField, Theme } from '@mui/material';
import { FC } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export const BaseTextInput: FC<Props> = (props) => {
  const { value, onChange, label, placeholder, sx = {} } = props;

  return (
    <TextField
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      sx={{ mt: 3, ...sx }}
      size={'small'}
      fullWidth
      label={label}
      variant="outlined"
      type={'text'}
    />
  );
};
