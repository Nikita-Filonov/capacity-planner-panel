import {
  UserVacation,
  UserVacationReason,
} from '@/entities/user-vacation/types';

export const USER_VACATION_REASON_EMOJI: Record<UserVacationReason, string> = {
  VACATION: '🏝',
  DAY_OFF: '🏷',
  SICK_LEAVE: '🤒',
  HOLIDAY: '🎉',
  OUT_OF_OFFICE: '📌',
  OTHER: '📎',
} as const;

export const USER_VACATION_REASON_TITLE: Record<UserVacationReason, string> = {
  VACATION: 'Vacation',
  DAY_OFF: 'Day off',
  SICK_LEAVE: 'Sick leave',
  HOLIDAY: 'Holiday',
  OUT_OF_OFFICE: 'Out of office',
  OTHER: 'Other',
} as const;

export const getUserVacationReasonEmoji = (reason: UserVacationReason) =>
  USER_VACATION_REASON_EMOJI[reason];

export const getUserVacationReasonTitle = (reason: UserVacationReason) => {
  const title = USER_VACATION_REASON_TITLE[reason];
  return `${getUserVacationReasonEmoji(reason)} ${title}`;
};

export const getUserVacationTitle = (vacation: UserVacation) => {
  return getUserVacationReasonTitle(vacation.reason);
};

export const getUserVacationFullTitle = (vacation: UserVacation) => {
  return `${getUserVacationTitle(vacation)} · ${vacation.startDate} – ${vacation.endDate}`;
};
