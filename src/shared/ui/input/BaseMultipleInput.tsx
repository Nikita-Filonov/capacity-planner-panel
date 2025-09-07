import { Autocomplete, Chip, TextField } from '@mui/material';
import { FC } from 'react';

type Props = {
  label: string;
  value: string[];
  error?: boolean;
  onChange: (mentions: string[]) => void;
  helperText?: string;
};

export const BaseMultipleInput: FC<Props> = (props) => {
  const { label, value, error, onChange, helperText } = props;

  return (
    <Autocomplete
      multiple
      freeSolo
      value={value}
      options={[]}
      onChange={(_, newValue) => onChange(newValue)}
      renderValue={(tagValue, getItemProps) =>
        tagValue.map((option, index) => (
          <Chip
            size="small"
            label={option}
            variant="outlined"
            {...getItemProps({ index })}
          />
        ))
      }
      renderInput={(params) => (
        <TextField
          {...params}
          size="small"
          variant="outlined"
          label={label}
          error={error}
          helperText={helperText}
        />
      )}
    />
  );
};
