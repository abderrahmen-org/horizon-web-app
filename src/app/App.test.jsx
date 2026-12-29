// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { request, setToken } from '../shared/api/index.js';
import { App } from './App.jsx';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  setToken(null);
});

it('signs me in right after I create my account', async () => {
  const fetchMock = vi.fn(async () => new Response('{"token":"abc","user":{"name":"Lina Haddad"}}', { status: 201 }));
  vi.stubGlobal('fetch', fetchMock);
  render(<App />);
  const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type('Full name', 'Lina Haddad');
  type('Major', 'Computer science');
  type('Email', 'lina@horizon.tn');
  type('Password', 'password');
  fireEvent.click(screen.getByRole('button', { name: 'Create account' }));

  expect(await screen.findByText('Welcome, Lina Haddad')).toBeDefined();
  await request('/api/users/me');
  expect(fetchMock.mock.lastCall[1].headers.Authorization).toBe('Bearer abc');
});
