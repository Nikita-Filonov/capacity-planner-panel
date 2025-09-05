import { SxProps, TextField, Theme } from '@mui/material';
import { FC, Fragment } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  value?: number;
  onChange: (value: number) => void;
  placeholder?: string;
};

export const BaseNumberInput: FC<Props> = (props) => {
  const { value, onChange, label, placeholder, sx = {} } = props;

  return (
    <Fragment>
      <TextField
        value={value?.toString()}
        placeholder={placeholder}
        onChange={(event) => onChange(Number(event.target.value))}
        sx={{ mt: 3, ...sx }}
        size={'small'}
        fullWidth
        label={label}
        variant="outlined"
        type={'number'}
      />
    </Fragment>
  );
};
