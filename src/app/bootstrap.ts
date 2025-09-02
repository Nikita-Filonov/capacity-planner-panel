import { SettingsManager } from '@/shared/config/settings';

export const bootstrap = async () => {
  await SettingsManager.setup();
};
