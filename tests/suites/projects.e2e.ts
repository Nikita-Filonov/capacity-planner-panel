import { expect, test } from '../fixtures/browser';

test.describe('Projects', { tag: '@smoke' }, () => {
  test('opens a project and navigates to the sprint capacity and tasks', async ({
    page,
  }) => {
    await page.goto('/projects');
    await page.getByText(/Atlas Checkout/).click();
    await expect(page).toHaveURL(/\/projects\/1\/sprints$/);
    await page.getByText(/Checkout launch/).click();
    await expect(page).toHaveURL(/\/projects\/1\/sprints\/1$/);
    await expect(page.getByText('Total sprint capacity')).toBeVisible();
    await expect(page.getByText(/ATL-12 · Verify payments/)).toBeVisible();
  });
});

test('creates a project and shows it in the collection', async ({ page }) => {
  await page.goto('/projects');
  await page.getByText(/Atlas Checkout/).waitFor();
  const toolbar = page
    .getByRole('heading', { name: 'Projects', exact: true })
    .locator('..');
  await toolbar.getByRole('button').first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox', { name: 'Name' }).fill('Beacon Analytics');
  await dialog.getByRole('textbox', { name: 'Tracker project id' }).fill('BCN');
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText(/Beacon Analytics/)).toBeVisible();
});
