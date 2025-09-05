import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { CreateProjectForm } from '@/entities/project/ui';
import type { CreateProjectRequest } from '@/entities/project/types';
import { Tracker } from '@/shared/constants';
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
  const createProjectMutation = useCreateProjectMutation({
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
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createProjectMutation.isPending}
    >
      <CreateProjectForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
