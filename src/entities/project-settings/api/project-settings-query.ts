import { useQuery } from '@tanstack/react-query';
import { getProjectSettings } from './project-settings-api';
import { projectSettingsKeys } from './project-settings-keys';
import type { ProjectId } from '@/entities/project/types';
import type { QueryOptions } from '@/shared/api/http';

type GetProjectSettingsData = Awaited<ReturnType<typeof getProjectSettings>>;

export const useGetProjectSettingsQuery = (
  projectId: ProjectId,
  options?: QueryOptions<GetProjectSettingsData>,
) =>
  useQuery({
    ...options,
    queryKey: projectSettingsKeys.detail(projectId),
    queryFn: () => getProjectSettings(projectId),
  });
