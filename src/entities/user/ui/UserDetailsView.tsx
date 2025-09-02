import { DetailsView } from '@/shared/ui/views';
import type { FC } from 'react';
import type { FullUser } from '@/entities/user/types';
import { UserVacationsChipsView } from '@/entities/user-vacation/ui';

type Props = {
  user: FullUser;
};

export const UserDetailsView: FC<Props> = ({ user }) => {
  return (
    <DetailsView
      items={[
        { label: 'ID', text: user.id, copyText: user.id.toString() },
        { label: 'Role', text: user.role.name, copyText: user.role.name },
        { label: 'Username', text: user.username, copyText: user.username },
        { label: 'Slack ID', text: user.slackId, copyText: user.slackId },
        {
          label: 'Jira account ID',
          text: user.jiraAccountId,
          copyText: user.jiraAccountId,
        },
        {
          label: 'Vacations',
          content: <UserVacationsChipsView userVacations={user.vacations} />,
        },
      ]}
    />
  );
};
