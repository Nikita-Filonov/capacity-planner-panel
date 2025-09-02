import { Autocomplete, Chip, TextField } from '@mui/material';
import { FC } from 'react';

type Props = {
  label: string;
  value: string[];
  onChange: (mentions: string[]) => void;
};

export const BaseMultipleInput: FC<Props> = ({ value, onChange, label }) => {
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
        <TextField {...params} size="small" variant="outlined" label={label} />
      )}
    />
  );
};
