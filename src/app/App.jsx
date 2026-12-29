import { useState } from 'react';
import { AuthPage } from '../pages/auth/index.js';
import { Sheet, Sky } from '../shared/ui/index.js';
import './App.css';

export function App() {
  const [me, setMe] = useState(null);
  if (!me) return <AuthPage onSignedIn={setMe} />;
  return (
    <>
      <Sky>
        <div className="page welcome-title">
          <h1>Welcome, {me.name}</h1>
        </div>
      </Sky>
      <main className="page">
        <Sheet>
          <p className="welcome-text">Your account is ready. Your news feed will be here soon.</p>
        </Sheet>
      </main>
    </>
  );
}
