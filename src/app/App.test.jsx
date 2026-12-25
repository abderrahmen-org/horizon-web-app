import { expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

it('shows the first page', () => {
  expect(renderToString(<App />)).toContain('Horizon');
});
