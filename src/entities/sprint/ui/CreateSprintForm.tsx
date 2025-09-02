import { Box } from '@mui/material';
import type { CreateSprintRequest } from '@/entities/sprint/types';
import type { FC } from 'react';
import type { SimpleUser } from '@/entities/user/types';
import { SelectUsersView } from '@/entities/user/ui';
import { UpdateSprintForm } from './UpdateSprintForm';

type Props = {
  users: SimpleUser[];
  request: CreateSprintRequest;
  setRequest: (request: CreateSprintRequest) => void;
};

export const CreateSprintForm: FC<Props> = (props) => {
  const { users, request, setRequest } = props;

  const onRequest =
    <K extends keyof CreateSprintRequest>(key: K) =>
    (value: CreateSprintRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  return (
    <Box>
      <UpdateSprintForm request={request} setRequest={setRequest} />
      <SelectUsersView
        users={users}
        selectedUsers={request.users}
        onSelectUsers={onRequest('users')}
      />
    </Box>
  );
};
