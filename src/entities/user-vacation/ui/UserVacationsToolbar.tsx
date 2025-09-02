import { BaseToolbar } from '@/shared/ui/toolbar';
import type { FC } from 'react';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';

type Props = {
  loading: boolean;
  onCreate: () => void;
  onRefresh: () => Promise<unknown>;
};

export const UserVacationsToolbar: FC<Props> = (props) => {
  const { loading, onCreate, onRefresh } = props;

  return (
    <BaseToolbar
      title={'User vacations'}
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
