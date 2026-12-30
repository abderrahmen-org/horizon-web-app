// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

const fetchMock = vi.fn();
const LINA = '{"id":"1","name":"Lina Haddad"}';
const answer = (status, body) => fetchMock.mockImplementationOnce(async () => new Response(body, { status }));
const noConnection = () => fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
const remembered = () => localStorage.getItem('horizon.token');
const press = (name) => fireEvent.click(screen.getByRole('button', { name }));
const signInPage = () => screen.findByRole('heading', { name: 'Sign in' });

// Loads the code again, as a refresh does: only what the browser stored is still there.
async function openApp() {
  cleanup();
  vi.resetModules();
  const { App } = await import('./App.jsx');
  render(<App />);
}

beforeEach(() => vi.stubGlobal('fetch', fetchMock));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  fetchMock.mockReset();
  localStorage.clear();
});

it('keeps me signed in after a refresh', async () => {
  await openApp();
  answer(200, `{"token":"abc","user":${LINA}}`);
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'lina@horizon.tn' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password' } });
  press('Sign in');
  await screen.findByText('Welcome, Lina Haddad');

  answer(200, LINA);
  await openApp();
  expect(screen.getByRole('status').textContent).toBe('Opening Horizon…');
  expect(await screen.findByText('Welcome, Lina Haddad')).toBeDefined();
  const [path, { headers }] = fetchMock.mock.lastCall;
  expect(path).toBe('/api/users/me');
  expect(headers.Authorization).toBe('Bearer abc');
});

it('asks for nothing when nobody is signed in', async () => {
  await openApp();
  expect(await signInPage()).toBeDefined();
  expect(fetchMock).not.toHaveBeenCalled();
});

it('brings me to the sign-in page when my token is refused', async () => {
  localStorage.setItem('horizon.token', 'old');
  answer(401, '{"error":"Sign in first"}');
  await openApp();
  expect(await signInPage()).toBeDefined();
  expect(remembered()).toBeNull();
});

it('brings me to the sign-in page when my token is refused later on', async () => {
  localStorage.setItem('horizon.token', 'abc');
  answer(200, LINA);
  await openApp();
  await screen.findByText('Welcome, Lina Haddad');

  const { request } = await import('../shared/api/index.js');
  answer(401, '{"error":"Sign in first"}');
  await request('/api/posts/feed').catch(() => {});
  expect(await signInPage()).toBeDefined();
});

it('says that Horizon cannot be reached, keeps my token, and tries again', async () => {
  localStorage.setItem('horizon.token', 'abc');
  noConnection();
  await openApp();
  expect((await screen.findByRole('alert')).textContent).toMatch("Horizon can't be reached");
  expect(remembered()).toBe('abc');

  noConnection();
  press('Try again');
  await waitFor(() => expect(screen.getByRole('button', { name: 'Try again' }).disabled).toBe(false));

  answer(200, LINA);
  press('Try again');
  expect(await screen.findByText('Welcome, Lina Haddad')).toBeDefined();
});

it('goes to the sign-in page when my token has ended by the time I try again', async () => {
  localStorage.setItem('horizon.token', 'old');
  noConnection();
  await openApp();
  await screen.findByRole('alert');
  answer(401, '{"error":"Sign in first"}');
  press('Try again');
  expect(await signInPage()).toBeDefined();
});

async function openSignedIn() {
  localStorage.setItem('horizon.token', 'abc');
  answer(200, LINA);
  await openApp();
  await screen.findByText('Welcome, Lina Haddad');
}

it('ends the token in user-service when I sign out, and forgets it', async () => {
  await openSignedIn();
  answer(204, null);
  press('Sign out');
  expect(await signInPage()).toBeDefined();
  const [path, { method, headers }] = fetchMock.mock.lastCall;
  expect([path, method, headers.Authorization]).toEqual(['/api/auth/logout', 'POST', 'Bearer abc']);
  expect(remembered()).toBeNull();
});

it('signs me out when the token had already ended', async () => {
  await openSignedIn();
  answer(401, '{"error":"Sign in first"}');
  press('Sign out');
  expect(await signInPage()).toBeDefined();
  expect(remembered()).toBeNull();
});

it('keeps me signed in, and says so, when signing out did not work', async () => {
  await openSignedIn();
  noConnection();
  press('Sign out');
  expect((await screen.findByRole('alert')).textContent).toMatch('You are still signed in.');
  expect(remembered()).toBe('abc');

  answer(204, null);
  press('Sign out');
  expect(await signInPage()).toBeDefined();
});
