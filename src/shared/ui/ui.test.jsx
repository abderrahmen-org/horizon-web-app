import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { Avatar, Button, Field, Sky, skyOf } from './index.js';
import { initials } from './Avatar.jsx';
import { SKIES } from './skies.js';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it('shows the sky of the moment', () => {
  vi.setSystemTime(new Date(2027, 0, 15, 9));
  expect(html(<Sky />)).toContain(SKIES[3].top);
  vi.setSystemTime(new Date(2027, 0, 15, 18));
  expect(html(<Sky />)).toContain(SKIES[6].top);
});

it('shows the sky it is given instead, even the first one', () => {
  vi.setSystemTime(new Date(2027, 0, 15, 9));
  expect(html(<Sky sky={0} />)).toContain(SKIES[0].top);
});

it('takes the first letters of the first and the last name', () => {
  expect(initials('Amira Ben Salah')).toBe('AS');
  expect(initials(' élodie  martin ')).toBe('ÉM');
  expect(initials('Amira')).toBe('A');
  expect(initials('')).toBe('');
});

it('gives an avatar the colors of the person, whatever their name is', () => {
  const { pale, deep } = SKIES[skyOf('b')];
  for (const name of ['Amira', 'Omar']) {
    expect(html(<Avatar id="b" name={name} />)).toContain(`--pale:${pale};--deep:${deep}`);
  }
});

it('does not submit a form with a button, unless it is asked to', () => {
  expect(html(<Button>Connect</Button>)).toContain('type="button"');
  expect(html(<Button type="submit">Save changes</Button>)).toContain('type="submit"');
});

it('connects a field to its label and its error', () => {
  const field = html(<Field label="Email" hint="Your university address" error="Enter a valid email" />);
  const id = field.match(/<label for="([^"]+)"/)[1];
  expect(field).toContain(`<input id="${id}" aria-invalid="true" aria-describedby="${id}-note"`);
  expect(field).toContain(`<p id="${id}-note" class="field-error">Enter a valid email</p>`);
  expect(field).not.toContain('Your university address');
});
