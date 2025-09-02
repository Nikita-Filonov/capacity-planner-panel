import type { FC } from 'react';
import { SelectUsersView } from '@/entities/user/ui';
import type { SimpleUser } from '@/entities/user/types';
import type { SetSprintUsersRequest } from '@/entities/sprint/types';

type Props = {
  users: SimpleUser[];
  request: SetSprintUsersRequest;
  setRequest: (request: SetSprintUsersRequest) => void;
};

export const SetSprintUsersForm: FC<Props> = (props) => {
  const { users, request, setRequest } = props;

  const onRequest =
    <K extends keyof SetSprintUsersRequest>(key: K) =>
    (value: SetSprintUsersRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  return (
    <SelectUsersView
      users={users}
      selectedUsers={request.users}
      onSelectUsers={onRequest('users')}
    />
  );
};
