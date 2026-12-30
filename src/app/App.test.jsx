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

const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const press = (name) => fireEvent.click(screen.getByRole('button', { name }));

it('goes from signing in to creating an account, and back', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeDefined();
  press('Create an account');
  expect(screen.getByRole('heading', { name: 'Create your profile' })).toBeDefined();
  press('Sign in');
  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeDefined();
});

it('signs me in right after I create my account', async () => {
  const fetchMock = vi.fn(async () => new Response('{"token":"abc","user":{"name":"Lina Haddad"}}', { status: 201 }));
  vi.stubGlobal('fetch', fetchMock);
  render(<App />);
  press('Create an account');
  type('Full name', 'Lina Haddad');
  type('Major', 'Computer science');
  type('Email', 'lina@horizon.tn');
  type('Password', 'password');
  press('Create account');

  expect(await screen.findByText('Welcome, Lina Haddad')).toBeDefined();
  await request('/api/users/me');
  expect(fetchMock.mock.lastCall[1].headers.Authorization).toBe('Bearer abc');
});
