import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { ProjectId } from '@/entities/project/types';
import { ProjectDetailsView } from '@/entities/project/ui';
import { useGetProjectQuery } from '@/entities/project/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  projectId: ProjectId;
};

export const ProjectDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, projectId } = props;

  const getProjectQuery = useGetProjectQuery(projectId, { enabled: modal });
  const project = getProjectQuery?.data?.project;

  return (
    <BaseModal title={'Project details'} modal={modal} setModal={setModal}>
      {project && <ProjectDetailsView project={project} />}
    </BaseModal>
  );
};
