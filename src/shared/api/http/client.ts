import ky, { type KyInstance } from 'ky';
import { HTTPError } from './error';
import { SettingsManager } from '@/shared/config/settings';

let client: KyInstance | null = null;

const getHTTPClient = (): KyInstance => {
  return ky.create({
    hooks: {
      afterResponse: [
        async (_req, _opt, response) => {
          if (response.ok) return response;

          let body: unknown;
          try {
            body = await response.clone().json();
          } catch {
            throw new HTTPError(`${response.status}`, {
              status: response.status,
            });
          }

          throw new HTTPError(`${response.status}`, {
            status: response.status,
            payload: body,
          });
        },
      ],
    },
    headers: { 'Content-Type': 'application/json' },
    prefixUrl: SettingsManager.apiUrl,
    throwHttpErrors: false,
  });
};

export const httpClient = (): KyInstance => {
  if (!client) {
    client = getHTTPClient();
  }
  return client;
};
