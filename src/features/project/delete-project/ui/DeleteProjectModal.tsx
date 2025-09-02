import { FC } from 'react';
import type { Project } from '@/entities/project/types';
import { ActionModal } from '@/shared/ui/modal';
import { useDeleteProjectMutation } from '@/entities/project/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  project: Project;
};

export const DeleteProjectModal: FC<Props> = (props) => {
  const { modal, setModal, project } = props;
  const deleteProjectMutation = useDeleteProjectMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => deleteProjectMutation.mutate({ id: project.id });

  return (
    <ActionModal
      title={`Delete project "${project.name}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteProjectMutation.isPending}
    />
  );
};
