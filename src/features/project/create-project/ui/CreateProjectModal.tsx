import { BaseModal } from '@/shared/ui/modal';
import { Tracker } from '@/shared/constants';
import { useValidationErrorsStore } from '@/shared/libs/api';
import { type FC, useEffect, useState } from 'react';
import { CreateProjectForm } from '@/entities/project/ui';
import type { CreateProjectRequest } from '@/entities/project/types';
import { useCreateProjectMutation } from '@/entities/project/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
};

const defaultRequest: CreateProjectRequest = {
  name: '',
  tracker: Tracker.JIRA,
  trackerProjectId: '',
};

export const CreateProjectModal: FC<Props> = ({ modal, setModal }) => {
  const [request, setRequest] = useState<CreateProjectRequest>(defaultRequest);
  const validationErrorsStore = useValidationErrorsStore();
  const createProjectMutation = useCreateProjectMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest(defaultRequest);
    }
  }, [modal]);

  const onCreate = () => createProjectMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create project'}
      modal={modal}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createProjectMutation.isPending}
    >
      <CreateProjectForm
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
