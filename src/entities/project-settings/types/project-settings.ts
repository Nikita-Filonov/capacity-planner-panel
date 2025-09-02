export interface ProjectSettings {
  projectId: number;
  slackMentions: string[];
  slackChannelWebhook: string | null;
}

export interface UpdateProjectSettingsRequest {
  slackMentions: string[];
  slackChannelWebhook: string | null;
}

export interface GetProjectSettingsResponse {
  settings: ProjectSettings;
}
