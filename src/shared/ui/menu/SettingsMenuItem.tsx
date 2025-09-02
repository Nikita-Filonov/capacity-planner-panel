import { BaseMenuItem } from './BaseMenuItem';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { FC } from 'react';

type Props = {
  onClick: () => void;
};

export const SettingsMenuItem: FC<Props> = ({ onClick }) => {
  return (
    <BaseMenuItem
      icon={<SettingsOutlinedIcon fontSize={'small'} />}
      title={'Settings'}
      onClick={onClick}
    />
  );
};
