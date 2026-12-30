import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { signOut } from './signOut.js';
import './SignOutButton.css';

// White, because it lies on the sky. Calls onSignedOut once the token has ended.
export function SignOutButton({ onSignedOut }) {
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  async function press() {
    setError(null);
    setSending(true);
    try {
      await signOut();
      onSignedOut();
    } catch (problem) {
      setError(problem.message);
      setSending(false);
    }
  }

  return (
    <div className="sign-out">
      <button type="button" onClick={press} disabled={sending}>
        <LogOut size={18} aria-hidden="true" />
        Sign out
      </button>
      {error && <p role="alert">You are still signed in. {error}</p>}
    </div>
  );
}
