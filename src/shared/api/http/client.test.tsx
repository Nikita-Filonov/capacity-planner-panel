import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { HTTPError } from '@/shared/api/http';
import { httpClient } from '@/shared/api/http/client';
import { SettingsManager } from '@/shared/config/settings';
import { handleHTTPError, useValidationErrorsStore } from '@/shared/libs/api';
import {
  notifyError,
  notifyInfo,
  notifySuccess,
  notifyWarning,
  setNotifier,
} from '@/shared/notify';
import { config } from '@/test/fixtures/demo';

it('uses the configured API and preserves JSON or plain HTTP error responses', async () => {
  const fetch = vi.fn<typeof globalThis.fetch>();
  fetch.mockResolvedValueOnce(Response.json(config));
  vi.stubGlobal('fetch', fetch);
  try {
    await SettingsManager.setup();
    const client = httpClient();
    expect(httpClient()).toBe(client);
    fetch.mockResolvedValueOnce(Response.json({ projects: [] }));
    await expect(client.get('projects').json()).resolves.toEqual({
      projects: [],
    });
    const request = fetch.mock.calls[1][0];
    expect(request).toBeInstanceOf(Request);
    expect((request as Request).url).toBe('http://localhost/api/v1/projects');
    expect((request as Request).headers.get('content-type')).toBe(
      'application/json',
    );

    const data = { detail: 'Project is already registered' };
    fetch.mockResolvedValueOnce(Response.json(data, { status: 409 }));
    await expect(client.get('projects')).rejects.toMatchObject({
      name: 'HTTPError',
      status: 409,
      payload: data,
    });

    fetch.mockResolvedValueOnce(new Response('proxy failure', { status: 502 }));
    await expect(client.get('projects', { retry: 0 })).rejects.toMatchObject({
      name: 'HTTPError',
      status: 502,
      payload: undefined,
    });
  } finally {
    vi.unstubAllGlobals();
  }
});

it('maps FastAPI validation locations, supports non-field errors and clears old errors', () => {
  const error = new HTTPError('422', {
    status: 422,
    payload: {
      detail: [
        { loc: ['body', 'users', 0], msg: 'Invalid user', type: 'int_parsing' },
        { msg: 'Invalid sprint' },
        {},
      ],
    },
  });
  expect(error.isValidationError).toBe(true);
  expect(error.isSystemError).toBe(false);
  expect(error.validationErrors).toEqual([
    { loc: ['body', 'users', 0], msg: 'Invalid user', type: 'int_parsing' },
    { loc: [], msg: 'Invalid sprint' },
    { loc: [], msg: '[object Object]' },
  ]);
  const { result } = renderHook(useValidationErrorsStore);
  act(() => result.current.setFromError(error));
  expect(result.current.at('body.users.0')).toBe(true);
  expect(result.current.text('body.users.0')).toBe('Invalid user');
  act(() => result.current.setFromError(new Error('Not validation')));
  expect(result.current.text('body.users.0')).toBe('Invalid user');
  act(() => result.current.clearAll());
  expect(result.current.all()).toEqual({});
  expect(result.current.at('body.users.0')).toBe(false);
});

it('notifies on system errors and passes the selected notification variant', () => {
  const notify = vi.fn();
  setNotifier(notify);
  const error = new HTTPError('409', {
    status: 409,
    payload: { detail: 'Duplicate task' },
  });
  expect(error.isSystemError).toBe(true);
  expect(error.validationErrors).toEqual([]);
  expect(new HTTPError('offline').systemError).toBe('Unknown error');
  handleHTTPError(error);
  handleHTTPError(
    new HTTPError('422', { status: 422, payload: { detail: [] } }),
  );
  handleHTTPError(new Error('offline'));
  notifyError('Error', { duration: 250 });
  notifySuccess('Saved');
  notifyInfo('Sync started');
  notifyWarning('Capacity exceeded');
  expect(notify.mock.calls).toEqual([
    ['Duplicate task', { variant: 'error' }],
    ['Error', { variant: 'error', duration: 250 }],
    ['Saved', { variant: 'success' }],
    ['Sync started', { variant: 'info' }],
    ['Capacity exceeded', { variant: 'warning' }],
  ]);
});
