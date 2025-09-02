import { DetailsView } from '@/shared/ui/views';
import type { FC } from 'react';
import type { UserVacation } from '@/entities/user-vacation/types';
import { getUserVacationReasonTitle } from '@/entities/user-vacation/libs';

type Props = {
  userVacation: UserVacation;
};

export const UserVacationDetailsView: FC<Props> = ({ userVacation }) => {
  return (
    <DetailsView
      items={[
        {
          label: 'ID',
          text: userVacation.id,
          copyText: userVacation.id.toString(),
        },
        {
          label: 'Reason',
          text: getUserVacationReasonTitle(userVacation.reason),
          copyText: userVacation.reason,
        },
        {
          label: 'Start date',
          text: userVacation.startDate,
          copyText: userVacation.startDate,
        },
        {
          label: 'End date',
          text: userVacation.endDate,
          copyText: userVacation.endDate,
        },
      ]}
    />
  );
};
