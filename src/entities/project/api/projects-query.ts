import { useQuery } from '@tanstack/react-query';
import { getProject, getProjects } from './projects-api';
import { projectsKeys } from './projects-keys';
import type { ProjectId } from '@/entities/project/types';
import type { QueryOptions } from '@/shared/api/http';

type GetProjectData = Awaited<ReturnType<typeof getProject>>;
type GetProjectsData = Awaited<ReturnType<typeof getProjects>>;

export const useGetProjectQuery = (
  id: ProjectId,
  options?: QueryOptions<GetProjectData>,
) =>
  useQuery({
    ...options,
    queryKey: projectsKeys.detail(id),
    queryFn: () => getProject(id),
  });

export const useGetProjectsQuery = (options?: QueryOptions<GetProjectsData>) =>
  useQuery({
    ...options,
    queryKey: projectsKeys.list(),
    queryFn: getProjects,
  });

export const useGetProjectsModalQuery = (
  options?: QueryOptions<GetProjectsData>,
) => {
  return useQuery({
    ...options,
    queryKey: projectsKeys.listModal(),
    queryFn: getProjects,
  });
};
