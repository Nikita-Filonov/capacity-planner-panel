import { act, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { installApi } from '@/test/fixtures/render';

it('bootstraps the production router and opens the users page', async () => {
  window.history.replaceState(null, '', '/users');
  document.body.innerHTML = '<div id="root"></div>';
  const api = await installApi();

  await import('@/main');

  expect(await screen.findByText(/Maya Chen/)).toBeVisible();
  for (const [path, label] of [
    ['/', /Welcome to Capacity Planner/],
    ['/roles', /Engineer/],
    ['/roles/1/tracker-rules', /ATL · Story/],
    ['/users/1/vacations', /2027-01-12/],
    ['/projects', /Atlas Checkout/],
    ['/projects/1/sprints', /Checkout launch/],
    ['/projects/1/sprints/1', /Verify payments/],
  ] as const) {
    await act(async () => {
      window.history.pushState(null, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    const matching = await screen.findAllByText(label);
    expect(matching[0]).toBeVisible();
  }
  expect(api.requests.some(({ pathname }) => pathname === '/config')).toBe(
    true,
  );
  expect(api.unexpected).toEqual([]);
});
