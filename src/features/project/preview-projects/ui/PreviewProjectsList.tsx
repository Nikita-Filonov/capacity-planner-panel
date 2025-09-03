import { ProjectsList } from '@/entities/project/ui';
import { useAppNavigate } from '@/shared/routing/hooks';
import type { Project } from '@/entities/project/types';
import { useGetProjectsQuery } from '@/entities/project/api';

export const PreviewProjectsList = () => {
  const { goSprints } = useAppNavigate();

  const getProjectsQuery = useGetProjectsQuery();
  const projects = getProjectsQuery?.data?.projects ?? [];

  const onOpen = (project: Project) => {
    goSprints({ projectId: project.id.toString() });
  };

  return (
    <ProjectsList
      loading={getProjectsQuery.isPending}
      readonly={true}
      projects={projects.slice(0, 5)}
      onOpenProject={onOpen}
    />
  );
};
