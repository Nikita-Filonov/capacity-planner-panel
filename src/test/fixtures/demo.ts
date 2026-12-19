export const project = {
  id: 1,
  name: 'Atlas Checkout',
  tracker: 'JIRA',
  trackerProjectId: 'ATL',
};

export const trackerRule = {
  id: 1,
  tracker: 'JIRA',
  roleId: 1,
  trackerFieldId: 'assignee',
  trackerFieldType: 'assignee',
  trackerProjectId: 'ATL',
  trackerProjectKey: 'ATL',
  trackerIssueTypeId: '10001',
  trackerIssueTypeKey: 'Story',
};

export const role = {
  id: 1,
  name: 'Engineer',
  hoursPerDay: 6,
  adjustmentHoursPerSprint: 2,
  trackerRules: [trackerRule],
};

export const vacation = {
  id: 1,
  userId: 1,
  reason: 'VACATION',
  startDate: '2027-01-12',
  endDate: '2027-01-13',
};

export const maya = {
  id: 1,
  username: 'Maya Chen',
  slackId: 'U001',
  jiraAccountId: 'maya',
  role,
  vacations: [vacation],
};

export const leo = {
  ...maya,
  id: 2,
  username: 'Leo Rivera',
  slackId: 'U002',
  jiraAccountId: 'leo',
  vacations: [],
};

export const sprint = {
  id: 1,
  name: 'Checkout launch',
  startDate: '2027-01-11',
  endDate: '2027-01-22',
  users: [maya, leo],
  projectId: 1,
};

export const nextSprint = { ...sprint, id: 2, name: 'Next sprint' };

export const task = {
  id: 1,
  name: 'Verify payments',
  key: 'ATL-12',
  tracker: 'JIRA',
  units: 'hours',
  important: true,
  estimate: 8,
  userId: 1,
  sprintId: 1,
  url: 'https://jira.example.com/browse/ATL-12',
};

export const settings = {
  projectId: 1,
  slackMentions: ['U001'],
  slackChannelWebhook: 'https://slack.example.com/hook',
};

export const capacity = {
  totalSprintCapacity: {
    plan: 100,
    fact: 8,
    delta: -92,
    utilization: 0.08,
    units: 'hours',
  },
  sprintCapacityByUser: {
    1: { plan: 40, fact: 8, delta: -32, utilization: 0.2, units: 'hours' },
    2: { plan: 60, fact: 0, delta: -60, utilization: 0, units: 'hours' },
  },
};

export const config = {
  serverUrl: 'http://localhost',
  apiVersion: '/api/v1',
  apiDateFormat: 'YYYY-MM-DD',
  apiTimeFormat: 'HH:mm:ss',
  durationFormat: 'm[m]s[s]',
  pickerDateFormat: 'dd.MM.yyyy',
  pickerTimeFormat: 'HH:mm',
};
