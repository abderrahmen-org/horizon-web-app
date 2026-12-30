import { useEffect, useState } from 'react';
import { SKIES, skyAt } from './skies.js';
import './Sky.css';

// The top of a page. It shows the sky of the moment, or the one you give it, such as a person's own sky.
// tall fills most of the screen, with a bigger campus and sun, for the page before you sign in.
export function Sky({ sky, tall = false, children }) {
  const now = useSkyOfTheMoment();
  const { top, mid, low, disc, height, night } = SKIES[sky ?? now];
  return (
    <header className={tall ? 'sky sky-tall' : 'sky'} style={{ '--top': top, '--mid': mid, '--low': low, '--disc': disc }}>
      <Campus height={tall ? height * 1.5 : height} radius={tall ? 55 : 38} night={night} />
      <div className="sky-content">{children}</div>
    </header>
  );
}

// Looks at the clock every minute, so the sky also changes while the page stays open.
function useSkyOfTheMoment() {
  const [sky, setSky] = useState(() => skyAt(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setSky(skyAt(new Date())), 60_000);
    return () => clearInterval(timer);
  }, []);
  return sky;
}

const WINDOWS = [
  [117.7, 143, 4, 6], [133.7, 143, 4, 6], [149.7, 143, 4, 6],
  [187.5, 140, 4.5, 10], [205.7, 140, 4.5, 10], [223.5, 140, 4.5, 10],
  [257.5, 136, 4, 6],
  [285, 133, 5, 5], [297, 133, 5, 5], [309, 133, 5, 5], [285, 144, 5, 5], [309, 144, 5, 5],
  [331, 144, 5, 5], [343, 144, 5, 5],
];

// The sun or the moon behind the campus. The ground is at y = 160. Screen readers skip it.
function Campus({ height, radius, night }) {
  return (
    <svg className="campus" viewBox="0 0 460 160" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop offset="0.38" stopColor="var(--disc)" stopOpacity="0.33" />
          <stop offset="0.6" stopColor="var(--disc)" stopOpacity="0.1" />
          <stop offset="1" stopColor="var(--disc)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="190" cy={160 - height} r={radius * 2.6} fill="url(#glow)" />
      <circle cx="190" cy={160 - height} r={radius} fill="var(--disc)" />
      <path className="hill" d="M26 160Q234 118 442 160z" />
      <g className="buildings">
        <circle cx="82" cy="151" r="9" />
        <circle cx="96.4" cy="147" r="12.5" />
        <path d="M112 160V138h16.6v-5.4h16V138h27v22z" />
        <path d="M179.4 160V134h9.2a19.5 19.5 0 0 1 18-19.2V108h2.7v6.8a19.5 19.5 0 0 1 18.2 19.2h9.2v26z" />
        <path d="M249.7 160v-45.6l9.8-14.4 9.7 14.4V160z" />
        <path d="M278 160v-31.3h45.6v9.1h32.6V160z" />
        <circle cx="370.5" cy="149.6" r="10.4" />
        <circle cx="387.4" cy="145.7" r="13.5" />
      </g>
      <circle cx="259.5" cy="123.5" r="4.6" fill="var(--disc)" />
      {night && WINDOWS.map(([x, y, width, height]) => (
        <rect key={`${x} ${y}`} x={x} y={y} width={width} height={height} fill="#ffd98a" />
      ))}
    </svg>
  );
}
