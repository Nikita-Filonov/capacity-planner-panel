import { Tracker } from '@/shared/constants';
import type { RoleId } from '@/entities/role/types';

export type RoleTrackerRuleId = number;

export enum TrackerFieldType {
  ASSIGNEE = 'assignee',
  ESTIMATE = 'estimate',
}

export interface RoleTrackerRule {
  id: RoleTrackerRuleId;
  tracker: Tracker;
  roleId: RoleId;
  trackerFieldId: string;
  trackerFieldType: TrackerFieldType;
  trackerProjectId: string;
  trackerProjectKey: string;
  trackerIssueTypeId: string;
  trackerIssueTypeKey: string;
}

export interface CreateRoleTrackerRuleRequest {
  roleId: RoleId;
  trackerFieldId: string;
  trackerFieldType: TrackerFieldType;
  trackerProjectId: string;
  trackerProjectKey: string;
  trackerIssueTypeId: string;
  trackerIssueTypeKey: string;
}

export interface UpdateRoleTrackerRuleRequest {
  trackerFieldId: string;
  trackerFieldType: TrackerFieldType;
  trackerProjectId: string;
  trackerProjectKey: string;
  trackerIssueTypeId: string;
  trackerIssueTypeKey: string;
}

export interface GetRoleTrackerRulesQuery extends Record<string, number> {
  roleId: RoleId;
}

export interface GetRoleTrackerRulesResponse {
  rules: RoleTrackerRule[];
}

export interface GetRoleTrackerRuleResponse {
  rule: RoleTrackerRule;
}
