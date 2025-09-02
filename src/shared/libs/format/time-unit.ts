import { TimeUnit } from '@/shared/constants';

export const formatTimeUnit = (unit: TimeUnit) => {
  switch (unit) {
    case TimeUnit.DAYS:
      return 'd';
    case TimeUnit.HOURS:
      return 'h';
    default:
      return 'unknown unit';
  }
};
