import { Fragment, useState } from 'react';
import type { Project } from '@/entities/project/types';
import { useAppNavigate } from '@/shared/routing/hooks';
import { ProjectsList, ProjectsToolbar } from '@/entities/project/ui';
import { UpdateProjectModal } from '@/features/project/update-project/ui';
import { CreateProjectModal } from '@/features/project/create-project/ui';
import { DeleteProjectModal } from '@/features/project/delete-project/ui';
import { ProjectDetailsModal } from '@/features/project/project-details/ui/';
import { UpdateProjectSettingsModal } from '@/features/project-settings/update-project-settings/ui';
import { useGetProjectsQuery } from '@/entities/project/api';

export const ProjectsWidget = () => {
  const { goSprints } = useAppNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [createProjectModal, setCreateProjectModal] = useState(false);
  const [updateProjectModal, setUpdateProjectModal] = useState(false);
  const [deleteProjectModal, setDeleteProjectModal] = useState(false);
  const [projectDetailsModal, setProjectDetailsModal] = useState(false);
  const [projectSettingsModal, setProjectSettingsModal] = useState(false);

  const getProjectsQuery = useGetProjectsQuery();
  const projects = getProjectsQuery?.data?.projects ?? [];

  const onCreate = () => setCreateProjectModal(true);

  const onOpen = (project: Project) => {
    goSprints({ projectId: project.id.toString() });
  };

  const onUpdate = (project: Project) => {
    setProject(project);
    setUpdateProjectModal(true);
  };

  const onDelete = (project: Project) => {
    setProject(project);
    setDeleteProjectModal(true);
  };

  const onDetails = (project: Project) => {
    setProject(project);
    setProjectDetailsModal(true);
  };

  const onSettings = (project: Project) => {
    setProject(project);
    setProjectSettingsModal(true);
  };

  return (
    <Fragment>
      <ProjectsToolbar
        loading={getProjectsQuery.isFetching}
        onCreate={onCreate}
        onRefresh={getProjectsQuery.refetch}
      />
      <ProjectsList
        loading={getProjectsQuery.isPending}
        projects={projects}
        onOpenProject={onOpen}
        onEditProject={onUpdate}
        onDeleteProject={onDelete}
        onProjectDetails={onDetails}
        onProjectSettings={onSettings}
      />
      <CreateProjectModal
        modal={createProjectModal}
        setModal={setCreateProjectModal}
      />
      {project && (
        <UpdateProjectModal
          project={project}
          modal={updateProjectModal}
          setModal={setUpdateProjectModal}
        />
      )}
      {project && (
        <DeleteProjectModal
          project={project}
          modal={deleteProjectModal}
          setModal={setDeleteProjectModal}
        />
      )}
      {project && (
        <ProjectDetailsModal
          projectId={project.id}
          modal={projectDetailsModal}
          setModal={setProjectDetailsModal}
        />
      )}
      {project && (
        <UpdateProjectSettingsModal
          project={project}
          modal={projectSettingsModal}
          setModal={setProjectSettingsModal}
        />
      )}
    </Fragment>
  );
};
