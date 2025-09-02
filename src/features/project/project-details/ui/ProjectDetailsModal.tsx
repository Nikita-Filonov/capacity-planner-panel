import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { Project } from '@/entities/project/types';
import { ProjectDetailsView } from '@/entities/project/ui';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  project: Project;
};

export const ProjectDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, project } = props;

  return (
    <BaseModal title={'Project details'} modal={modal} setModal={setModal}>
      <ProjectDetailsView project={project} />
    </BaseModal>
  );
};
