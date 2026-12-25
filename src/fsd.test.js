// Checks our folder rules on every source file, so CI fails when one is broken:
// 1. A layer imports only from the layers below it: app > pages > widgets > features > entities > shared.
// 2. A slice is imported only through its index.js: 'entities/user', not 'entities/user/api/userApi.js'.
import { expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = dirname(fileURLToPath(import.meta.url));
const LAYERS = ['shared', 'entities', 'features', 'widgets', 'pages', 'app'];

// "entities/user/api/userApi.js" -> { layer: 'entities', slice: 'user', rest: ['api', 'userApi.js'] }
function locate(path) {
  const [layer, slice, ...rest] = relative(SRC, path).split(sep);
  return { layer, slice: layer === 'app' ? '' : slice, rest };
}

it('follows the import rules between layers', () => {
  const files = readdirSync(SRC, { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !/\.test\.jsx?$/.test(f));
  const problems = [];
  for (const file of files) {
    const from = locate(join(SRC, file));
    if (!LAYERS.includes(from.layer)) continue;
    for (const [, spec] of readFileSync(join(SRC, file), 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"](\.[^'"]*)['"]/g)) {
      const to = locate(resolve(SRC, dirname(file), spec));
      if (!LAYERS.includes(to.layer)) continue;
      // Inside one slice everything is allowed. shared has parts (api, ui, lib), not slices, so they may use each other.
      if (to.layer === from.layer && (to.slice === from.slice || from.layer === 'shared')) continue;
      if (LAYERS.indexOf(to.layer) >= LAYERS.indexOf(from.layer)) problems.push(`${file} imports '${spec}': same or higher layer`);
      else if (to.rest.length > 0 && to.rest.join() !== 'index.js') problems.push(`${file} imports '${spec}': use the slice's index.js`);
    }
  }
  expect(problems).toEqual([]);
});
