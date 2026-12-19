import { expect, it } from 'vitest';
import { getTrackerTitle } from '@/entities/tracker/libs';
import { Tracker, TimeUnit } from '@/shared/constants';
import { getQueryString } from '@/shared/api/http';
import { fromApiDate, toApiDate } from '@/shared/libs/api';
import { formatTimeUnit } from '@/shared/libs/format';
import { flatSx } from '@/shared/libs/theme';
import { SettingsManager } from '@/shared/config/settings';
import { installApi } from './fixtures/render';

it('keeps zero, repeats arrays, and omits missing query values', () => {
  expect(getQueryString(undefined)).toBe('');
  expect(
    getQueryString({ projectId: 0, userId: null, key: ['ATL-12', 'ATL-16'] }),
  ).toBe('projectId=0&key=ATL-12&key=ATL-16');
});

it('applies the configured date format without turning empty dates into values', async () => {
  await installApi();
  expect(fromApiDate(null)).toBeNull();
  expect(toApiDate(null)).toBeNull();
  expect(toApiDate(new Date(2027, 0, 11))).toBe('2027-01-11');
  expect(fromApiDate('2027-01-11')).toEqual(new Date(2027, 0, 11));
  expect(SettingsManager.apiDateTimeFormat).toBe('YYYY-MM-DD HH:mm:ss');
  expect(SettingsManager.pickerDateTimeFormat).toBe('dd.MM.yyyy HH:mm');
  expect(SettingsManager.durationFormat).toBe('m[m]s[s]');
});

it('displays both supported trackers and both estimate units', () => {
  expect(getTrackerTitle(Tracker.JIRA)).toBe('Jira');
  expect(getTrackerTitle(Tracker.YOUTRACK)).toBe('YouTrack');
  expect(getTrackerTitle('retired' as Tracker)).toBe('unknown tracker');
  expect(formatTimeUnit(TimeUnit.DAYS)).toBe('d');
  expect(formatTimeUnit(TimeUnit.HOURS)).toBe('h');
  expect(formatTimeUnit('weeks' as TimeUnit)).toBe('unknown unit');
});

it('normalizes optional and combined style props without changing their order', () => {
  expect(flatSx()).toEqual([]);
  expect(flatSx({ mt: 2 })).toEqual([{ mt: 2 }]);
  expect(flatSx([{ mt: 2 }, false, { p: 1 }])).toEqual([
    { mt: 2 },
    false,
    { p: 1 },
  ]);
});
