// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SignUpForm } from './index.js';

const fetchMock = vi.fn();
const onSignedIn = vi.fn();
const field = (label) => screen.getByLabelText(label);
const type = (label, value) => fireEvent.change(field(label), { target: { value } });
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
const answer = (status, body) => fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  render(<SignUpForm onSignedIn={onSignedIn} />);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

function fillIn() {
  type('Full name', ' Lina Haddad ');
  type('Major', 'Computer science');
  type('Email', 'lina@horizon.tn');
  type('Password', 'password');
}

it('shows the field of the role I choose, and remembers what I typed for the other one', () => {
  type('Major', 'Computer science');
  fireEvent.click(field('Teacher'));
  expect(screen.queryByLabelText('Major')).toBeNull();
  expect(field('Speciality').value).toBe('');
  fireEvent.click(field('Staff'));
  expect(field('Role in the administration').value).toBe('');
  fireEvent.click(field('Student'));
  expect(field('Major').value).toBe('Computer science');
});

it('sends only the field of my role', async () => {
  answer(201, { token: 'abc', user: { name: 'Lina Haddad' } });
  fillIn();
  fireEvent.click(field('Teacher'));
  type('Speciality', 'History');
  send();
  await waitFor(() => expect(onSignedIn).toHaveBeenCalledWith({ name: 'Lina Haddad' }));
  const [path, { body }] = fetchMock.mock.lastCall;
  expect(path).toBe('/api/auth/register');
  expect(JSON.parse(body)).toEqual({
    role: 'teacher', name: 'Lina Haddad', speciality: 'History', email: 'lina@horizon.tn', password: 'password',
  });
});

it('explains a mistake, goes to it, keeps what I typed and sends nothing', () => {
  fillIn();
  type('Email', 'lina@horizon');
  send();
  expect(screen.getByText(/Enter a valid email address/)).toBeDefined();
  expect(document.activeElement).toBe(field('Email'));
  expect(field('Email').value).toBe('lina@horizon');
  expect(field('Password').value).toBe('password');
  expect(fetchMock).not.toHaveBeenCalled();

  type('Email', 'lina@horizon.tn');
  expect(screen.queryByText(/Enter a valid email address/)).toBeNull();
});

it('says under the email that it is already used', async () => {
  answer(409, { error: 'Email is already used' });
  fillIn();
  send();
  await screen.findByText('This email already has an account.');
  expect(field('Email').getAttribute('aria-invalid')).toBe('true');
  expect(field('Major').value).toBe('Computer science');
  expect(onSignedIn).not.toHaveBeenCalled();
});

it('shows any other problem, and lets me try again', async () => {
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
  fillIn();
  send();
  expect((await screen.findByRole('alert')).textContent).toContain("Horizon can't be reached");
  expect(field('Password').value).toBe('password');
  expect(screen.getByRole('button', { name: 'Create account' }).disabled).toBe(false);
});

it('sends the form once, even when I press the button twice', () => {
  fetchMock.mockReturnValue(new Promise(() => {}));
  fillIn();
  send();
  send();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('shows and hides the password', () => {
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
  expect(field('Password').type).toBe('text');
  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));
  expect(field('Password').type).toBe('password');
});
