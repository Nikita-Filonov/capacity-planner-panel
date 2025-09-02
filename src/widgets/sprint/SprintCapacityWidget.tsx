import { WidgetView } from '@/shared/ui/views';
import { SprintCapacityView } from '@/entities/sprint/ui';
import type { FC } from 'react';
import type { SprintId } from '@/entities/sprint/types';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useGetSprintCapacityQuery } from '@/entities/sprint/api';

type Props = {
  sprintId: SprintId;
};

export const SprintCapacityWidget: FC<Props> = ({ sprintId }) => {
  const getSprintCapacityQuery = useGetSprintCapacityQuery(sprintId);
  const capacity = getSprintCapacityQuery?.data?.totalSprintCapacity;

  return (
    <WidgetView
      title={'Total sprint capacity'}
      loading={getSprintCapacityQuery.isPending}
      actions={[
        {
          icon: <RefreshIcon fontSize={'small'} />,
          loading: getSprintCapacityQuery.isFetching,
          onClick: getSprintCapacityQuery.refetch,
        },
      ]}
    >
      {capacity && <SprintCapacityView capacity={capacity} />}
    </WidgetView>
  );
};
