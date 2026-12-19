import { expect, test } from '@playwright/test';

const project = {
  id: 1,
  name: 'Atlas Checkout',
  tracker: 'JIRA',
  trackerProjectId: 'ATL',
};

test.beforeEach(async ({ page }) => {
  await page.route('**/api/v1/projects', (route) =>
    route.fulfill({ json: { projects: [project] } }),
  );
});

test('serves the app and displays the project list @smoke', async ({
  page,
}) => {
  await page.goto('/projects');

  await expect(page.getByText(/Atlas Checkout/)).toBeVisible();
});

test('opens the sprints for the selected project', async ({ page }) => {
  await page.route('**/api/v1/projects/1', (route) =>
    route.fulfill({ json: { project } }),
  );
  await page.route('**/api/v1/sprints?projectId=1', (route) =>
    route.fulfill({
      json: {
        sprints: [
          {
            id: 1,
            name: 'Checkout launch',
            users: [],
            startDate: '2027-01-11',
            endDate: '2027-01-22',
          },
        ],
      },
    }),
  );

  await page.goto('/projects');
  await page.getByText(/Atlas Checkout/).click();

  await expect(page).toHaveURL(/\/projects\/1\/sprints$/);
  await expect(page.getByText(/Checkout launch/)).toBeVisible();
});
