import { afterEach, describe, expect, it, vi } from 'vitest';
import { SettingsManager } from '../../src/shared/config/settings';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('SettingsManager', () => {
  it('uses the production server settings', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        Response.json({
          serverUrl: 'https://capacity.example',
          apiVersion: '/api/v1',
        }),
      ),
    );

    await SettingsManager.setup();

    expect(SettingsManager.apiUrl).toBe('https://capacity.example/api/v1');
    expect(SettingsManager.getStaticFileUrl('logo.png')).toBe(
      'https://capacity.example/static/logo.png',
    );
  });

  it('uses Vite settings when the runtime endpoint is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    vi.stubEnv('VITE_SERVER_URL', 'http://localhost:13000');
    vi.stubEnv('VITE_API_VERSION', '/api/v1');

    await SettingsManager.setup();

    expect(SettingsManager.apiUrl).toBe('http://localhost:13000/api/v1');
  });
});
