import { useEffect, useState } from 'react';
import { getMe } from '../entities/user/index.js';
import { SignOutButton } from '../features/auth/index.js';
import { AuthPage } from '../pages/auth/index.js';
import { hasToken, onTokenRefused } from '../shared/api/index.js';
import { Button, Logo, Sheet, Sky } from '../shared/ui/index.js';
import './App.css';

export function App() {
  const [me, setMe] = useState(null);
  // Only when the browser remembers a token is there a profile to load first.
  const [opening, setOpening] = useState(hasToken);
  const [problem, setProblem] = useState(null);

  async function open() {
    setOpening(true);
    try {
      setMe(await getMe());
      setProblem(null);
    } catch (error) {
      // After a 401 the token is gone, and the sign-in page is next. Anything else can work on the next try.
      setProblem(hasToken() ? error.message : null);
    }
    setOpening(false);
  }

  useEffect(() => {
    onTokenRefused(() => setMe(null));
    if (hasToken()) open();
    return () => onTokenRefused(() => {});
  }, []);

  if (problem) return <StartProblem message={problem} trying={opening} onTryAgain={open} />;
  if (opening) return <Sky><p className="page" role="status">Opening Horizon…</p></Sky>;
  if (!me) return <AuthPage onSignedIn={setMe} />;
  return (
    <>
      <Sky>
        <div className="page top-bar">
          <Logo />
          <SignOutButton onSignedOut={() => setMe(null)} />
        </div>
        <div className="page welcome-title">
          <h1>Welcome, {me.name}</h1>
        </div>
      </Sky>
      <main className="page">
        <Sheet>
          <p className="welcome-text">You are signed in. Your news feed will be here soon.</p>
        </Sheet>
      </main>
    </>
  );
}

// I am signed in, but my profile did not load. My token stays, so I don't have to sign in again.
function StartProblem({ message, trying, onTryAgain }) {
  return (
    <>
      <Sky>
        <div className="page top-bar"><Logo /></div>
      </Sky>
      <main className="page">
        <Sheet>
          <div className="start-problem">
            <h1>Horizon did not open</h1>
            <p role="alert">{message}</p>
            <Button onClick={onTryAgain} disabled={trying}>Try again</Button>
          </div>
        </Sheet>
      </main>
    </>
  );
}
