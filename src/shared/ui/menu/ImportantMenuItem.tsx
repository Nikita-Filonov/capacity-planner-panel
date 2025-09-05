import { FC } from 'react';
import StarIcon from '@mui/icons-material/Star';
import { BaseMenuItem } from './BaseMenuItem';

type Props = {
  onClick: () => void;
};

export const ImportantMenuItem: FC<Props> = ({ onClick }) => {
  return (
    <BaseMenuItem
      icon={<StarIcon fontSize={'small'} />}
      title={'Important'}
      onClick={onClick}
    />
  );
};
