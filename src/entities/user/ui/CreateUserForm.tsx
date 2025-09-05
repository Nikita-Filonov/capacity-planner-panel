import { Box } from '@mui/material';
import { BaseTextInput } from '@/shared/ui/input';
import type { CreateUserRequest } from '@/entities/user/types';
import type { FC } from 'react';
import { RoleSelect } from '@/entities/role/ui';
import type { RoleId, SimpleRole } from '@/entities/role/types';

type Props = {
  roles: SimpleRole[];
  request: CreateUserRequest;
  setRequest: (request: CreateUserRequest) => void;
};

export const CreateUserForm: FC<Props> = ({ roles, request, setRequest }) => {
  const onRequest =
    <K extends keyof CreateUserRequest>(key: K) =>
    (value: CreateUserRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  const onSelectRoleId = (roleId: RoleId | null) => {
    if (roleId) {
      onRequest('roleId')(roleId);
    }
  };

  return (
    <Box>
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Username'}
        value={request.username}
        onChange={onRequest('username')}
      />
      <RoleSelect
        roles={roles}
        roleId={request.roleId}
        onSelectRoleId={onSelectRoleId}
      />
      <BaseTextInput
        label={'Slack id'}
        value={request.slackId}
        onChange={onRequest('slackId')}
      />
      <BaseTextInput
        label={'Jira account id'}
        value={request.jiraAccountId}
        onChange={onRequest('jiraAccountId')}
      />
    </Box>
  );
};
