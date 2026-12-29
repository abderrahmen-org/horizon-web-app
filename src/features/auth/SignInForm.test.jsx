// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { request, setToken } from '../../shared/api/index.js';
import { SignInForm } from './index.js';

const fetchMock = vi.fn();
const onSignedIn = vi.fn();
const field = (label) => screen.getByLabelText(label);
const type = (label, value) => fireEvent.change(field(label), { target: { value } });
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
const answer = (status, body) => fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  render(<SignInForm onSignedIn={onSignedIn} />);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
  setToken(null);
});

it('lets me in with the right password, and keeps the token', async () => {
  answer(200, { token: 'abc', user: { name: 'Lina Haddad' } });
  type('Email', ' lina@horizon.tn ');
  type('Password', ' password ');
  send();
  await waitFor(() => expect(onSignedIn).toHaveBeenCalledWith({ name: 'Lina Haddad' }));
  const [path, { body }] = fetchMock.mock.lastCall;
  expect(path).toBe('/api/auth/login');
  expect(JSON.parse(body)).toEqual({ email: 'lina@horizon.tn', password: ' password ' });

  answer(200, {});
  await request('/api/users/me');
  expect(fetchMock.mock.lastCall[1].headers.Authorization).toBe('Bearer abc');
});

it('shows the message of the service when the password is wrong, and keeps what I typed', async () => {
  answer(401, { error: 'Wrong email or password' });
  type('Email', 'lina@horizon.tn');
  type('Password', 'wrong');
  send();
  expect((await screen.findByRole('alert')).textContent).toBe('Wrong email or password');
  expect(field('Email').value).toBe('lina@horizon.tn');
  expect(field('Password').value).toBe('wrong');
  expect(onSignedIn).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Sign in' }).disabled).toBe(false);
});

it('asks for what is missing, and sends nothing', () => {
  send();
  expect(screen.getByText('Enter your email address.')).toBeDefined();
  expect(screen.getByText('Enter your password.')).toBeDefined();
  expect(document.activeElement).toBe(field('Email'));
  expect(fetchMock).not.toHaveBeenCalled();
});

it('tells password managers what each field is', () => {
  expect(field('Email').autocomplete).toBe('username');
  expect(field('Password').autocomplete).toBe('current-password');
});
