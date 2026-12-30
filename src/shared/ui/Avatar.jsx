import { SKIES, skyOf } from './skies.js';
import './Avatar.css';

// A person's initials in the colors of their own sky. size is in pixels.
// Screen readers skip it, because the person's name is always next to it.
export function Avatar({ id, name, size = 44 }) {
  const { pale, deep } = SKIES[skyOf(id)];
  return (
    <span className="avatar" style={{ '--pale': pale, '--deep': deep, '--size': `${size}px` }} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

// "Amira Ben Salah" -> "AS", "Amira" -> "A"
export function initials(name) {
  const words = name.trim().split(/\s+/);
  const ends = words.length > 1 ? [words[0], words.at(-1)] : words;
  return ends.map((word) => [...word][0] ?? '').join('').toUpperCase();
}
