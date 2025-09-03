import { Fragment, useState } from 'react';
import type { Sprint } from '@/entities/sprint/types';
import { useAppNavigate, useSprintsRouteParams } from '@/shared/routing/hooks';
import { SprintsList, SprintsToolbar } from '@/entities/sprint/ui';
import { UpdateSprintModal } from '@/features/sprint/update-sprint/ui';
import { CreateSprintModal } from '@/features/sprint/create-sprint/ui';
import { DeleteSprintModal } from '@/features/sprint/delete-sprint/ui';
import { SprintDetailsModal } from '@/features/sprint/sprint-details/ui';
import { useGetSprintsQuery } from '@/entities/sprint/api';

export const SprintsWidget = () => {
  const { projectId } = useSprintsRouteParams();
  const { goSprintDetails } = useAppNavigate();

  const getSprintsQuery = useGetSprintsQuery({ projectId });
  const sprints = getSprintsQuery?.data?.sprints ?? [];

  const [sprint, setSprint] = useState<Sprint | null>(null);
  const [createSprintModal, setCreateSprintModal] = useState(false);
  const [updateSprintModal, setUpdateSprintModal] = useState(false);
  const [deleteSprintModal, setDeleteSprintModal] = useState(false);
  const [sprintDetailsModal, setSprintDetailsModal] = useState(false);

  const onRefresh = async () => await getSprintsQuery.refetch();

  const onCreate = () => setCreateSprintModal(true);

  const onOpen = (sprint: Sprint) => {
    goSprintDetails({
      sprintId: sprint.id.toString(),
      projectId: projectId.toString(),
    });
  };

  const onUpdate = (sprint: Sprint) => {
    setSprint(sprint);
    setUpdateSprintModal(true);
  };

  const onDelete = (sprint: Sprint) => {
    setSprint(sprint);
    setDeleteSprintModal(true);
  };

  const onDetails = (sprint: Sprint) => {
    setSprint(sprint);
    setSprintDetailsModal(true);
  };

  return (
    <Fragment>
      <SprintsToolbar
        loading={getSprintsQuery.isFetching}
        onCreate={onCreate}
        onRefresh={onRefresh}
      />
      <SprintsList
        loading={getSprintsQuery.isPending}
        sprints={sprints}
        onOpenSprint={onOpen}
        onEditSprint={onUpdate}
        onDeleteSprint={onDelete}
        onSprintDetails={onDetails}
      />
      <CreateSprintModal
        modal={createSprintModal}
        setModal={setCreateSprintModal}
        projectId={projectId}
      />
      {sprint && (
        <UpdateSprintModal
          sprint={sprint}
          modal={updateSprintModal}
          setModal={setUpdateSprintModal}
        />
      )}
      {sprint && (
        <DeleteSprintModal
          sprint={sprint}
          modal={deleteSprintModal}
          setModal={setDeleteSprintModal}
        />
      )}
      {sprint && (
        <SprintDetailsModal
          sprintId={sprint.id}
          modal={sprintDetailsModal}
          setModal={setSprintDetailsModal}
        />
      )}
    </Fragment>
  );
};
