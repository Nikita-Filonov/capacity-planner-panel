import { WidgetView } from '@/shared/ui/views';
import { SprintDetailsView } from '@/entities/sprint/ui';
import { SetSprintUsersModal } from '@/features/sprint/set-sprint-users/ui';
import { type FC, useState } from 'react';
import type { SprintId } from '@/entities/sprint/types';
import RefreshIcon from '@mui/icons-material/Refresh';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import { useGetSprintQuery } from '@/entities/sprint/api';
import { Box } from '@mui/material';

type Props = {
  sprintId: SprintId;
};

export const SprintDetailsWidget: FC<Props> = ({ sprintId }) => {
  const [sprintUsersModal, setSprintUsersModal] = useState(false);

  const getSprintQuery = useGetSprintQuery(sprintId);
  const sprint = getSprintQuery?.data?.sprint;

  const onSetUsers = () => setSprintUsersModal(true);

  return (
    <WidgetView
      title={'Sprint details'}
      loading={getSprintQuery.isPending}
      actions={[
        {
          icon: <PeopleAltOutlinedIcon fontSize={'small'} />,
          onClick: onSetUsers,
        },
        {
          icon: <RefreshIcon fontSize={'small'} />,
          loading: getSprintQuery.isFetching,
          onClick: getSprintQuery.refetch,
        },
      ]}
    >
      {sprint && (
        <Box sx={{ mt: 2 }}>
          <SprintDetailsView sprint={sprint} />
        </Box>
      )}
      {sprint && (
        <SetSprintUsersModal
          modal={sprintUsersModal}
          setModal={setSprintUsersModal}
          sprint={sprint}
        />
      )}
    </WidgetView>
  );
};
