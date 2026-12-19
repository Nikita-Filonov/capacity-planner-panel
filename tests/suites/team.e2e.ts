import { expect, test } from '../fixtures/browser';

test('opens a team member’s vacations', async ({ page }) => {
  await page.goto('/users');
  const row = page.getByRole('listitem').filter({ hasText: 'Maya Chen' });
  await row.getByRole('button').last().click();
  await page.getByRole('menuitem', { name: 'Vacations' }).click();
  await expect(page).toHaveURL(/\/users\/1\/vacations$/);
  await expect(page.getByText(/2027-01-12/)).toBeVisible();
});

test('opens the Jira rules for a role', async ({ page }) => {
  await page.goto('/roles');
  const row = page.getByRole('listitem').filter({ hasText: 'Engineer' });
  await row.getByRole('button').last().click();
  await page.getByRole('menuitem', { name: 'Tracker rules' }).click();
  await expect(page).toHaveURL(/\/roles\/1\/tracker-rules$/);
  await expect(page.getByText(/ATL · Story/)).toBeVisible();
});
