import { expect, it } from 'vitest';
import { checkSignUp, EMPTY } from './signUp.js';

const lina = { ...EMPTY, name: 'Lina Haddad', major: 'Computer science', email: 'lina@horizon.tn', password: 'password' };
const wrong = (change) => Object.keys(checkSignUp({ ...lina, ...change }));

it('accepts good data', () => {
  expect(checkSignUp(lina)).toEqual({});
});

it('asks for everything that is empty, and only for the field of my role', () => {
  expect(Object.keys(checkSignUp(EMPTY))).toEqual(['name', 'major', 'email', 'password']);
  expect(wrong({ role: 'teacher' })).toEqual(['speciality']);
  expect(wrong({ role: 'staff' })).toEqual(['adminRole']);
  expect(wrong({ name: '   ' })).toEqual(['name']);
});

it('has the same limits as API.md', () => {
  expect(wrong({ name: 'a'.repeat(100), major: 'a'.repeat(100), password: 'a'.repeat(72) })).toEqual([]);
  expect(wrong({ name: 'a'.repeat(101), major: 'a'.repeat(101), password: 'a'.repeat(73) })).toEqual(['name', 'major', 'password']);
  expect(wrong({ password: 'a'.repeat(8) })).toEqual([]);
  expect(wrong({ password: 'a'.repeat(7) })).toEqual(['password']);
  expect(wrong({ email: `${'a'.repeat(190)}@horizon.tn` })).toEqual(['email']);
});

it('refuses what is not an email address', () => {
  for (const email of ['lina', 'lina@horizon', 'li na@horizon.tn', '@horizon.tn']) expect(wrong({ email })).toEqual(['email']);
});
