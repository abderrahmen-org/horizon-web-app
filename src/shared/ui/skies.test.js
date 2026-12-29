import { expect, it } from 'vitest';
import { SKIES, skyAt, skyOf } from './skies.js';

const at = (hours, minutes = 0) => skyAt(new Date(2027, 0, 15, hours, minutes));

it('has one sky for every 3 hours of the day', () => {
  expect(SKIES).toHaveLength(8);
  expect([0, 3, 6, 9, 12, 15, 18, 21].map((hour) => at(hour))).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
});

it('takes the closest sky between two of them', () => {
  expect(at(10, 29)).toBe(3);
  expect(at(10, 31)).toBe(4);
});

it('goes back to the sky of midnight late in the evening', () => {
  expect(at(22, 29)).toBe(7);
  expect(at(22, 31)).toBe(0);
  expect(at(23, 59)).toBe(0);
});

// Worked out by hand: 'a' is 97, and 97 % 8 = 1. 'ab' is 97 * 31 + 98 = 3105, and 3105 % 8 = 1.
it('follows the rule of DESIGN.md for the sky of a person', () => {
  expect(skyOf('')).toBe(0);
  expect(skyOf('a')).toBe(1);
  expect(skyOf('ab')).toBe(1);
  expect(skyOf('b')).toBe(2);
});

it('always gives a person one of the eight skies, also for long ids', () => {
  const id = '65a4f0c2e13b7a0012345678';
  expect(SKIES[skyOf(id)]).toBeDefined();
  expect(skyOf(id)).toBe(skyOf(id));
});
