import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type { SimpleUser, UpdateUserRequest } from '@/entities/user/types';
import { CreateUserForm } from '@/entities/user/ui';
import { useGetRolesQuery } from '@/entities/role/api';
import { useUpdateUserMutation } from '@/entities/user/api';
import { useValidationErrorsStore } from '@/shared/libs/api';

type Props = {
  user: SimpleUser;
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const UpdateUserModal: FC<Props> = ({ modal, setModal, user }) => {
  const [request, setRequest] = useState<UpdateUserRequest>({
    roleId: 0,
    slackId: '',
    username: '',
    jiraAccountId: '',
  });

  const validationErrorsStore = useValidationErrorsStore();
  const getRolesQuery = useGetRolesQuery({ enabled: modal });
  const updateUserMutation = useUpdateUserMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  const roles = getRolesQuery?.data?.roles ?? [];

  useEffect(() => {
    if (modal) {
      setRequest({
        roleId: user.role.id,
        slackId: user.slackId,
        username: user.username,
        jiraAccountId: user.jiraAccountId,
      });
    }
  }, [modal, user]);

  const onUpdate = () => updateUserMutation.mutate({ id: user.id, request });

  return (
    <BaseModal
      title={'Update user'}
      modal={modal}
      loading={getRolesQuery.isPending}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onUpdate}
      confirmLoading={updateUserMutation.isPending}
      confirmDisabled={request.username.length === 0}
    >
      <CreateUserForm
        roles={roles}
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
