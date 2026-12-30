import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { hasToken, onTokenRefused, request, setToken } from './index.js';

const fetchMock = vi.fn();

beforeEach(() => vi.stubGlobal('fetch', fetchMock));

afterEach(() => {
  vi.unstubAllGlobals();
  fetchMock.mockReset();
  setToken(null);
  onTokenRefused(() => {});
});

const answer = (status, body) => fetchMock.mockResolvedValue(new Response(body, { status }));

it('returns the data of a good answer', async () => {
  answer(200, '{"name":"Test"}');
  expect(await request('/api/users/me')).toEqual({ name: 'Test' });
});

it('returns null when a good answer is empty', async () => {
  answer(204, null);
  expect(await request('/api/auth/logout', { method: 'POST' })).toBeNull();
});

it('sends the body as JSON', async () => {
  answer(201, '{}');
  await request('/api/posts', { method: 'POST', body: { text: 'Hello' } });
  expect(fetchMock).toHaveBeenCalledWith('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{"text":"Hello"}',
  });
});

it('adds the token once there is one, and stops after it is removed', async () => {
  const sentHeaders = () => fetchMock.mock.lastCall[1].headers;
  answer(200, '{}');
  setToken('abc');
  await request('/api/users/me');
  expect(sentHeaders()).toEqual({ Authorization: 'Bearer abc' });

  answer(200, '{}');
  setToken(null);
  await request('/api/users/me');
  expect(sentHeaders()).toEqual({});
});

it('turns an error answer into its message and status', async () => {
  answer(401, '{"error":"Wrong email or password"}');
  await expect(request('/api/auth/login', { method: 'POST', body: {} })).rejects.toMatchObject({
    name: 'ApiError',
    message: 'Wrong email or password',
    status: 401,
  });
});

it('has a message of its own when the error is not JSON', async () => {
  answer(502, '<html>Bad Gateway</html>');
  await expect(request('/api/posts/feed')).rejects.toMatchObject({
    message: 'Something went wrong. Try again in a moment.',
    status: 502,
  });
});

it('says so when Horizon cannot be reached', async () => {
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
  await expect(request('/api/posts/feed')).rejects.toMatchObject({
    message: "Horizon can't be reached. Check your connection and try again.",
    status: 0,
  });
});

it('forgets a refused token and tells the app', async () => {
  const refused = vi.fn();
  onTokenRefused(refused);
  setToken('old');
  answer(401, '{"error":"Sign in first"}');
  await expect(request('/api/users/me')).rejects.toMatchObject({ status: 401 });
  expect(hasToken()).toBe(false);
  expect(refused).toHaveBeenCalledOnce();
});

it('keeps the token after any other error', async () => {
  setToken('abc');
  answer(500, '{"error":"Something went wrong"}');
  await expect(request('/api/users/me')).rejects.toMatchObject({ status: 500 });
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
  await expect(request('/api/users/me')).rejects.toMatchObject({ status: 0 });
  expect(hasToken()).toBe(true);
});

it('does not call a wrong password a refused token', async () => {
  const refused = vi.fn();
  onTokenRefused(refused);
  answer(401, '{"error":"Wrong email or password"}');
  await expect(request('/api/auth/login', { method: 'POST', body: {} })).rejects.toMatchObject({ status: 401 });
  expect(refused).not.toHaveBeenCalled();
});

it('keeps a new token when a late answer refuses the old one', async () => {
  setToken('old');
  answer(401, '{"error":"Sign in first"}');
  const late = request('/api/users/me');
  setToken('new');
  await expect(late).rejects.toMatchObject({ status: 401 });
  expect(hasToken()).toBe(true);
});
