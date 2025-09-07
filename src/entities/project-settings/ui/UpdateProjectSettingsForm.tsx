import { Box } from '@mui/material';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import { BaseMultipleInput, BaseTextInput } from '@/shared/ui/input';
import type { UpdateProjectSettingsRequest } from '@/entities/project-settings/types';
import type { FC } from 'react';

type Props = {
  request: UpdateProjectSettingsRequest;
  setRequest: (request: UpdateProjectSettingsRequest) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const UpdateProjectSettingsForm: FC<Props> = (props) => {
  const { request, setRequest, validationErrorsStore } = props;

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
        error={validationErrorsStore.at('body.slackMentions')}
        onChange={onRequest('slackMentions')}
        helperText={validationErrorsStore.text('body.slackMentions')}
      />
      <BaseTextInput
        label={'Slack channel webhook'}
        value={request.slackChannelWebhook || ''}
        error={validationErrorsStore.at('body.slackChannelWebhook')}
        onChange={onRequest('slackChannelWebhook')}
        helperText={validationErrorsStore.text('body.slackChannelWebhook')}
      />
    </Box>
  );
};
