import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type { CloneSprintTasksRequest } from '@/entities/sprint-task/types';
import { CloneSprintTasksForm } from '@/entities/sprint-task/ui';
import type { ProjectId } from '@/entities/project/types';
import { useGetSprintsModalQuery } from '@/entities/sprint/api';
import { useGetProjectsModalQuery } from '@/entities/project/api';
import { useCloneSprintTasksMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  destinationUserId: number;
  destinationSprintId: number;
};

const buildDefaultRequest = ({
  destinationUserId,
  destinationSprintId,
}: {
  destinationUserId: number;
  destinationSprintId: number;
}): CloneSprintTasksRequest => ({
  sourceUserId: 0,
  sourceSprintId: 0,
  destinationUserId,
  destinationSprintId,
});

export const CloneSprintTasksModal: FC<Props> = (props) => {
  const { modal, setModal, destinationUserId, destinationSprintId } = props;
  const [request, setRequest] = useState<CloneSprintTasksRequest>(
    buildDefaultRequest({ destinationUserId, destinationSprintId }),
  );
  const [projectId, setProjectId] = useState<ProjectId | null>(null);

  const getSprintsQuery = useGetSprintsModalQuery(
    projectId ? { projectId } : undefined,
    { enabled: modal && !!projectId },
  );
  const getProjectsQuery = useGetProjectsModalQuery({ enabled: modal });
  const cloneSprintTasksMutation = useCloneSprintTasksMutation({
    onSuccess: () => setModal(false),
  });

  const sprints = getSprintsQuery?.data?.sprints ?? [];
  const projects = getProjectsQuery?.data?.projects ?? [];

  useEffect(() => {
    if (modal) {
      setRequest(
        buildDefaultRequest({ destinationUserId, destinationSprintId }),
      );
    }
  }, [modal, destinationUserId, destinationSprintId]);

  const onClone = async () => {
    cloneSprintTasksMutation.mutate({ request });
  };

  return (
    <BaseModal
      title={'Clone sprint tasks'}
      modal={modal}
      loading={getSprintsQuery.isFetching || getProjectsQuery.isFetching}
      setModal={setModal}
      onConfirm={onClone}
      confirmLoading={cloneSprintTasksMutation.isPending}
      confirmDisabled={!request.sourceUserId || !request.sourceSprintId}
    >
      <CloneSprintTasksForm
        sprints={sprints}
        projects={projects}
        projectId={projectId}
        setProjectId={setProjectId}
        request={request}
        setRequest={setRequest}
      />
    </BaseModal>
  );
};
