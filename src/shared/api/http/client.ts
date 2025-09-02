import ky from 'ky';
import { SettingsManager } from '@/shared/config/settings';

export const httpClient = ky.create({
  // hooks: {
  //   afterResponse: [
  //     async (request, options, response) => {
  //       if (response.ok) {
  //         return;
  //       }
  //
  //       const status = response.status;
  //       try {
  //         const body = await response.json<any>();
  //         const message = body?.detail || `HTTP ${status}`;
  //         throw new HTTPError(message, { status, payload: body });
  //       } catch (error) {
  //         if (error instanceof HTTPError) {
  //           throw error;
  //         }
  //
  //         throw new HTTPError(`HTTP ${status}`, { status });
  //       }
  //     },
  //   ],
  // },
  headers: { 'Content-Type': 'application/json' },
  prefixUrl: SettingsManager.apiUrl,
  throwHttpErrors: true,
});
