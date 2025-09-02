import { BaseMenuItem } from './BaseMenuItem';
import type { FC } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

type Props = {
  entity?: string;
  onClick?: () => void;
};

export const CopyMenuItem: FC<Props> = ({ entity, onClick }) => {
  return (
    <BaseMenuItem
      icon={<ContentCopyIcon fontSize={'small'} />}
      title={`Copy ${entity}`}
      onClick={onClick}
    />
  );
};
