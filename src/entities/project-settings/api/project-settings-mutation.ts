import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProjectSettings } from './project-settings-api';
import { projectSettingsKeys } from './project-settings-keys';
import type { UpdateProjectSettingsRequest } from '@/entities/project-settings/types';
import type { ProjectId } from '@/entities/project/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type UpdateProjectSettingsData = Awaited<
  ReturnType<typeof updateProjectSettings>
>;

export const useUpdateProjectSettingsMutation = (
  options?: MutationOptions<
    UpdateProjectSettingsData,
    WithId<ProjectId> & WithRequest<UpdateProjectSettingsRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: projectSettingsKeys.update(),
    mutationFn: ({ id, request }) => updateProjectSettings(id, request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({
        queryKey: projectSettingsKeys.detail(variables.id),
      });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};
