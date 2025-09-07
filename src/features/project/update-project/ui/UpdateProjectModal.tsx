import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type { Project, UpdateProjectRequest } from '@/entities/project/types';
import { Tracker } from '@/shared/constants';
import { useValidationErrorsStore } from '@/shared/libs/api';
import { CreateProjectForm } from '@/entities/project/ui';
import { useUpdateProjectMutation } from '@/entities/project/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  project: Project;
};

export const UpdateProjectModal: FC<Props> = ({ modal, setModal, project }) => {
  const [request, setRequest] = useState<UpdateProjectRequest>({
    name: '',
    tracker: Tracker.JIRA,
    trackerProjectId: '',
  });
  const validationErrorsStore = useValidationErrorsStore();
  const updateProjectMutation = useUpdateProjectMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest({
        name: project.name,
        tracker: project.tracker,
        trackerProjectId: project.trackerProjectId,
      });
    }
  }, [modal, project]);

  const onUpdate = () => {
    updateProjectMutation.mutate({ id: project.id, request });
  };

  return (
    <BaseModal
      title={'Update project'}
      modal={modal}
      loading={updateProjectMutation.isPending}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onUpdate}
    >
      <CreateProjectForm
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
