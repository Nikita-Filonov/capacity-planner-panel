import { expect, test as base } from '@playwright/test';
import { createDemoApi } from '../../src/test/fixtures/api';

export const test = base.extend<{ demoApi: void }>({
  demoApi: [
    async ({ page }, use) => {
      const api = createDemoApi();
      const pageErrors: string[] = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));
      await page.route('**/api/v1/**', (route) => {
        const request = route.request();
        const reply = api.handle(
          request.method(),
          new URL(request.url()),
          request.postDataJSON() ?? undefined,
        );
        return route.fulfill(
          reply.body === undefined
            ? { status: reply.status }
            : { status: reply.status, json: reply.body },
        );
      });
      await use();
      expect(pageErrors, 'Uncaught browser errors').toEqual([]);
      expect(api.unexpected, 'Unexpected API calls').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
