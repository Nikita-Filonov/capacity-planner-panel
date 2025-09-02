import dayjs from 'dayjs';
import { SettingsManager } from '@/shared/config/settings';

export const toApiDate = (value: Date | dayjs.Dayjs | null): string | null =>
  value ? dayjs(value).format(SettingsManager.apiDateFormat) : null;

export const fromApiDate = (value: string | null): Date | null =>
  value ? dayjs(value, SettingsManager.apiDateFormat).toDate() : null;
