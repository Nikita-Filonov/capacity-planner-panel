import ky from 'ky';
import { HTTPError } from './error';
import { SettingsManager } from '@/shared/config/settings';

export const httpClient = ky.create({
  hooks: {
    afterResponse: [
      async (request, options, response) => {
        if (response.ok) {
          return response;
        }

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
