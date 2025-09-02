import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';

export const getRoleTrackerRuleTitle = (rule: RoleTrackerRule): string => {
  return `#${rule.id} · ${rule.trackerProjectKey} · ${rule.trackerIssueTypeKey}`;
};
