import { DetailsView } from '@/shared/ui/views';
import { UsersChipsView } from '@/entities/user/ui';
import type { Sprint } from '@/entities/sprint/types';
import type { FC } from 'react';

type Props = {
  sprint: Sprint;
};

export const SprintDetailsView: FC<Props> = ({ sprint }) => {
  return (
    <DetailsView
      items={[
        { label: 'ID', text: sprint.id, copyText: sprint.id.toString() },
        { label: 'Name', text: sprint.name, copyText: sprint.name },
        {
          label: 'Start date',
          text: sprint.startDate,
          copyText: sprint.startDate,
        },
        { label: 'End date', text: sprint.endDate, copyText: sprint.endDate },
        { label: 'Users', content: <UsersChipsView users={sprint.users} /> },
      ]}
    />
  );
};
