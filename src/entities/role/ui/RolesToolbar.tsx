import { BaseToolbar } from '@/shared/ui/toolbar';
import type { FC } from 'react';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';

type Props = {
  loading: boolean;
  onCreate: () => void;
  onRefresh: () => Promise<unknown>;
};

export const RolesToolbar: FC<Props> = ({ loading, onCreate, onRefresh }) => {
  return (
    <BaseToolbar
      title={'Roles'}
      actions={[
        { icon: <AddIcon fontSize={'small'} />, onClick: onCreate },
        {
          icon: <RefreshIcon fontSize={'small'} />,
          loading,
          onClick: onRefresh,
        },
      ]}
    />
  );
};
