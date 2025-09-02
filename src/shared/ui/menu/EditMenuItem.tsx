import { BaseMenuItem } from './BaseMenuItem';
import type { FC } from 'react';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

type Props = {
  onClick?: () => void;
};

export const EditMenuItem: FC<Props> = ({ onClick }) => {
  return (
    <BaseMenuItem
      icon={<EditOutlinedIcon fontSize={'small'} />}
      title={'Edit'}
      onClick={onClick}
    />
  );
};
