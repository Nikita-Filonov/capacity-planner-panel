import { Tracker } from '@/shared/constants';

export const getTrackerTitle = (tracker: Tracker): string => {
  switch (tracker) {
    case Tracker.JIRA:
      return 'Jira';
    case Tracker.YOUTRACK:
      return 'YouTrack';
    default:
      return 'unknown tracker';
  }
};
