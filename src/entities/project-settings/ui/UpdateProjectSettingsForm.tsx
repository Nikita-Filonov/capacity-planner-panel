import { Box } from '@mui/material';
import { BaseMultipleInput, BaseTextInput } from '@/shared/ui/input';
import type { UpdateProjectSettingsRequest } from '@/entities/project-settings/types';
import type { FC } from 'react';

type Props = {
  request: UpdateProjectSettingsRequest;
  setRequest: (request: UpdateProjectSettingsRequest) => void;
};

export const UpdateProjectSettingsForm: FC<Props> = (props) => {
  const { request, setRequest } = props;

  const onRequest =
    <K extends keyof UpdateProjectSettingsRequest>(key: K) =>
    (value: UpdateProjectSettingsRequest[K]) => {
      setRequest({ ...request, [key]: value });
    };

  return (
    <Box>
      <BaseMultipleInput
        label={'Slack mentions'}
        value={request.slackMentions}
        onChange={onRequest('slackMentions')}
      />
      <BaseTextInput
        label={'Slack channel webhook'}
        value={request.slackChannelWebhook || ''}
        onChange={onRequest('slackChannelWebhook')}
      />
    </Box>
  );
};
