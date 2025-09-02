import { BaseToolbar } from '@/shared/ui/toolbar';
import type { FC } from 'react';
import RefreshIcon from '@mui/icons-material/Refresh';

type Props = {
  loading: boolean;
  onRefresh: () => Promise<unknown>;
};

export const SprintDetailsToolbar: FC<Props> = (props) => {
  const { loading, onRefresh } = props;

  return (
    <BaseToolbar
      title={'Sprints'}
      actions={[
        {
          icon: <RefreshIcon fontSize={'small'} />,
          loading,
          onClick: onRefresh,
        },
      ]}
    />
  );
};
