import { Box } from '@mui/material';
import type { UpdateRoleTrackerRuleRequest } from '@/entities/role-tracker-rule/types';
import { BaseTextInput } from '@/shared/ui/input';
import { TrackerFieldType } from '@/shared/constants';
import { TrackerFieldTypeSelect } from '@/entities/tracker/ui';

type Props<Request extends UpdateRoleTrackerRuleRequest> = {
  request: Request;
  setRequest: (request: Request) => void;
};

export const CreateRoleTrackerRuleForm = <
  Request extends UpdateRoleTrackerRuleRequest,
>(
  props: Props<Request>,
) => {
  const { request, setRequest } = props;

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
      <BaseTextInput
        sx={{ mt: 0 }}
        label={'Tracker field id'}
        value={request.trackerFieldId}
        onChange={onRequest('trackerFieldId')}
      />
      <TrackerFieldTypeSelect
        fieldType={request.trackerFieldType}
        onSelectFieldType={onSelectFieldType}
      />
      <BaseTextInput
        label={'Tracker project id'}
        value={request.trackerProjectId}
        onChange={onRequest('trackerProjectId')}
      />
      <BaseTextInput
        label={'Tracker project key'}
        value={request.trackerProjectKey}
        onChange={onRequest('trackerProjectKey')}
      />
      <BaseTextInput
        label={'Tracker issue type id'}
        value={request.trackerIssueTypeId}
        onChange={onRequest('trackerIssueTypeId')}
      />
      <BaseTextInput
        label={'Tracker issue type key'}
        value={request.trackerIssueTypeKey}
        onChange={onRequest('trackerIssueTypeKey')}
      />
    </Box>
  );
};
