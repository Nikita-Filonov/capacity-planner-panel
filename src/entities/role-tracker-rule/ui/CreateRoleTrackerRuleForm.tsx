import { Box } from '@mui/material';
import type { UpdateRoleTrackerRuleRequest } from '@/entities/role-tracker-rule/types';
import { BaseTextInput } from '@/shared/ui/input';
import { TrackerFieldType } from '@/shared/constants';
import { TrackerFieldTypeSelect } from '@/entities/tracker/ui';
import type { ValidationErrorsStore } from '@/shared/libs/api';
import { ValidationErrorsView } from '@/shared/ui/views';

type Props<Request extends UpdateRoleTrackerRuleRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
  validationErrorsStore: ValidationErrorsStore;
};

export const CreateRoleTrackerRuleForm = <
  Request extends UpdateRoleTrackerRuleRequest,
>(
  props: Props<Request>,
) => {
  const { request, setRequest, validationErrorsStore } = props;

  const onRequest =
    <K extends keyof Request>(key: K) =>
    (value: Request[K]) => {
      setRequest({ ...request, [key]: value });
    };

  const onSelectFieldType = (fieldType: TrackerFieldType | null) => {
    if (fieldType) {
      onRequest('trackerFieldType')(fieldType);
    }
  };

  return (
    <Box>
      <ValidationErrorsView validationErrorsStore={validationErrorsStore} />
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Tracker field id'}
        value={request.trackerFieldId}
        error={validationErrorsStore.at('body.trackerFieldId')}
        onChange={onRequest('trackerFieldId')}
        helperText={validationErrorsStore.text('body.trackerFieldId')}
      />
      <TrackerFieldTypeSelect
        fieldType={request.trackerFieldType}
        onSelectFieldType={onSelectFieldType}
      />
      <BaseTextInput
        label={'Tracker project id'}
        value={request.trackerProjectId}
        error={validationErrorsStore.at('body.trackerProjectId')}
        onChange={onRequest('trackerProjectId')}
        helperText={validationErrorsStore.text('body.trackerProjectId')}
      />
      <BaseTextInput
        label={'Tracker project key'}
        value={request.trackerProjectKey}
        error={validationErrorsStore.at('body.trackerProjectKey')}
        onChange={onRequest('trackerProjectKey')}
        helperText={validationErrorsStore.text('body.trackerProjectKey')}
      />
      <BaseTextInput
        label={'Tracker issue type id'}
        value={request.trackerIssueTypeId}
        error={validationErrorsStore.at('body.trackerIssueTypeId')}
        onChange={onRequest('trackerIssueTypeId')}
        helperText={validationErrorsStore.text('body.trackerIssueTypeId')}
      />
      <BaseTextInput
        label={'Tracker issue type key'}
        value={request.trackerIssueTypeKey}
        error={validationErrorsStore.at('body.trackerIssueTypeKey')}
        onChange={onRequest('trackerIssueTypeKey')}
        helperText={validationErrorsStore.text('body.trackerIssueTypeKey')}
      />
    </Box>
  );
};
