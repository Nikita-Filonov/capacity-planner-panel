import { FC } from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { enUS } from 'date-fns/locale/en-US';
import { SxProps, Theme } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { SettingsManager } from '@/shared/config';

type Props = {
  sx?: SxProps<Theme>;
  label: string;
  value: Date | null;
  error?: boolean;
  maxDate?: Date;
  minDate?: Date;
  onChange: (value: Date | null) => void;
  helperText?: string;
};

export const BaseDatePicker: FC<Props> = (props) => {
  const { sx, label, value, error, onChange, helperText, maxDate, minDate } =
    props;

  return (
    <LocalizationProvider adapterLocale={enUS} dateAdapter={AdapterDateFns}>
      <DatePicker
        slotProps={{
          textField: {
            sx,
            size: 'small',
            error,
            fullWidth: true,
            helperText,
            placeholder: '15.06.2022',
          },
        }}
        value={value}
        label={label}
        maxDate={maxDate}
        minDate={minDate}
        onChange={onChange}
        format={SettingsManager.pickerDateFormat}
      />
    </LocalizationProvider>
  );
};
