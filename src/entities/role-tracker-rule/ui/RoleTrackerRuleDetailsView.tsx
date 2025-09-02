import { DetailsView } from '@/shared/ui/views';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';
import type { FC } from 'react';

type Props = {
  roleTrackerRule: RoleTrackerRule;
};

export const RoleTrackerRuleDetailsView: FC<Props> = ({ roleTrackerRule }) => {
  return (
    <DetailsView
      items={[
        {
          label: 'ID',
          text: roleTrackerRule.id,
          copyText: roleTrackerRule.id.toString(),
        },
        {
          label: 'Role ID',
          text: roleTrackerRule.roleId,
          copyText: roleTrackerRule.roleId.toString(),
        },
        {
          label: 'Tracker field ID',
          text: roleTrackerRule.trackerFieldId,
          copyText: roleTrackerRule.trackerFieldId,
        },
        {
          label: 'Tracker field type',
          text: roleTrackerRule.trackerFieldType,
          copyText: roleTrackerRule.trackerFieldType,
        },
        {
          label: 'Tracker project ID',
          text: roleTrackerRule.trackerProjectId,
          copyText: roleTrackerRule.trackerProjectId,
        },
        {
          label: 'Tracker project key',
          text: roleTrackerRule.trackerProjectKey,
          copyText: roleTrackerRule.trackerProjectKey,
        },
        {
          label: 'Tracker issue type ID',
          text: roleTrackerRule.trackerIssueTypeId,
          copyText: roleTrackerRule.trackerIssueTypeId,
        },
        {
          label: 'Tracker issue type key',
          text: roleTrackerRule.trackerIssueTypeKey,
          copyText: roleTrackerRule.trackerIssueTypeKey,
        },
      ]}
    />
  );
};
