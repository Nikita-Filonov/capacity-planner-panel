import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProject, deleteProject, updateProject } from './projects-api';
import { projectsKeys } from './projects-keys';
import type {
  CreateProjectRequest,
  ProjectId,
  UpdateProjectRequest,
} from '@/entities/project/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type CreateProjectData = Awaited<ReturnType<typeof createProject>>;
type UpdateProjectData = Awaited<ReturnType<typeof updateProject>>;
type DeleteProjectData = Awaited<ReturnType<typeof deleteProject>>;

export const useCreateProjectMutation = (
  options?: MutationOptions<
    CreateProjectData,
    WithRequest<CreateProjectRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: projectsKeys.create(),
    mutationFn: ({ request }) => createProject(request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: projectsKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useUpdateProjectMutation = (
  options?: MutationOptions<
    UpdateProjectData,
    WithId<ProjectId> & WithRequest<UpdateProjectRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: projectsKeys.update(),
    mutationFn: ({ id, request }) => updateProject(id, request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: projectsKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useDeleteProjectMutation = (
  options?: MutationOptions<DeleteProjectData, WithId<ProjectId>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: projectsKeys.delete(),
    mutationFn: ({ id }) => deleteProject(id),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: projectsKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};
