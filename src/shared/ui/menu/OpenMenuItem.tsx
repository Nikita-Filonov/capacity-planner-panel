import { BaseMenuItem } from './BaseMenuItem';
import type { FC } from 'react';
import InsertLinkIcon from '@mui/icons-material/InsertLink';

type Props = {
  entity?: string;
  onClick?: () => void;
};

export const OpenMenuItem: FC<Props> = ({ entity, onClick }) => {
  return (
    <BaseMenuItem
      icon={<InsertLinkIcon fontSize={'small'} />}
      title={`Open ${entity}`}
      onClick={onClick}
    />
  );
};
