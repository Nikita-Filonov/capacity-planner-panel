import { BaseMenuItem } from './BaseMenuItem';
import type { FC } from 'react';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';

type Props = {
  onClick?: () => void;
};

export const DeleteMenuItem: FC<Props> = ({ onClick }) => {
  return (
    <BaseMenuItem
      icon={<DeleteOutlineIcon fontSize={'small'} />}
      title={'Delete'}
      onClick={onClick}
    />
  );
};
