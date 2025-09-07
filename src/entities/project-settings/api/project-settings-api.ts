import { httpClient } from '@/shared/api/http';
import type {
  GetProjectSettingsResponse,
  UpdateProjectSettingsRequest,
} from '@/entities/project-settings/types';
import type { ProjectId } from '@/entities/project/types';

export const getProjectSettings = async (
  projectId: ProjectId,
): Promise<GetProjectSettingsResponse> => {
  return httpClient()
    .get(`project-settings/${projectId}`)
    .json<GetProjectSettingsResponse>();
};

export const updateProjectSettings = async (
  projectId: ProjectId,
  request: UpdateProjectSettingsRequest,
): Promise<GetProjectSettingsResponse> => {
  return httpClient()
    .patch(`project-settings/${projectId}`, { json: request })
    .json<GetProjectSettingsResponse>();
};
