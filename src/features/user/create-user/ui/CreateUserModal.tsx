import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { CreateUserForm } from '@/entities/user/ui';
import type { CreateUserRequest } from '@/entities/user/types';
import { useGetRolesQuery } from '@/entities/role/api';
import { useCreateUserMutation } from '@/entities/user/api';
import { useValidationErrorsStore } from '@/shared/libs/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
};

const defaultRequest: CreateUserRequest = {
  roleId: 0,
  slackId: '',
  username: '',
  jiraAccountId: '',
};

export const CreateUserModal: FC<Props> = ({ modal, setModal }) => {
  const [request, setRequest] = useState<CreateUserRequest>(defaultRequest);

  const validationErrorsStore = useValidationErrorsStore();
  const getRolesQuery = useGetRolesQuery({ enabled: modal });
  const createUserMutation = useCreateUserMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  const roles = getRolesQuery?.data?.roles ?? [];

  useEffect(() => {
    if (modal) {
      setRequest(defaultRequest);
    }
  }, [modal]);

  const onCreate = () => createUserMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create user'}
      modal={modal}
      loading={getRolesQuery.isPending}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createUserMutation.isPending}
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
