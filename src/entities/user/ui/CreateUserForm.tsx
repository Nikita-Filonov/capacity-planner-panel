import { Box } from '@mui/material';
import { BaseTextInput } from '@/shared/ui/input';
import type { CreateUserRequest } from '@/entities/user/types';
import type { FC } from 'react';
import { RoleSelect } from '@/entities/role/ui';
import type { RoleId, SimpleRole } from '@/entities/role/types';
import type { ValidationErrorsStore } from '@/shared/libs/api';

type Props = {
  roles: SimpleRole[];
  request: CreateUserRequest;
  setRequest: (request: CreateUserRequest) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const CreateUserForm: FC<Props> = (props) => {
  const { roles, request, setRequest, validationErrorsStore } = props;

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
        error={validationErrorsStore.at('body.username')}
        onChange={onRequest('username')}
        helperText={validationErrorsStore.text('body.username')}
      />
      <RoleSelect
        roles={roles}
        roleId={request.roleId}
        onSelectRoleId={onSelectRoleId}
      />
      <BaseTextInput
        label={'Slack id'}
        value={request.slackId}
        error={validationErrorsStore.at('body.slackId')}
        onChange={onRequest('slackId')}
        helperText={validationErrorsStore.text('body.slackId')}
      />
      <BaseTextInput
        label={'Jira account id'}
        value={request.jiraAccountId}
        error={validationErrorsStore.at('body.jiraAccountId')}
        onChange={onRequest('jiraAccountId')}
        helperText={validationErrorsStore.text('body.jiraAccountId')}
      />
    </Box>
  );
};
