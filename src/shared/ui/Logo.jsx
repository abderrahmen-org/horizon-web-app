import './Logo.css';

// The sun on the horizon, with our name.
export function Logo() {
  return (
    <div className="logo">
      <svg viewBox="0 0 26 16" width="26" height="16" aria-hidden="true">
        <path d="M4 9.5a9 9 0 0 1 18 0z" fill="#ffb238" />
        <rect y="12.5" width="26" height="3" rx="1.5" fill="currentColor" />
      </svg>
      Horizon
    </div>
  );
}
