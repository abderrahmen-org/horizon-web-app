import { useState } from 'react';
import { SignInForm, SignUpForm } from '../../features/auth/index.js';
import { Logo, Sheet, Sky } from '../../shared/ui/index.js';
import './AuthPage.css';

// What people see before they are signed in: the campus under a tall sky, with one of the two forms next to it.
export function AuthPage({ onSignedIn }) {
  const [isNew, setIsNew] = useState(false);
  const Form = isNew ? SignUpForm : SignInForm;
  return (
    <div className="auth-page">
      <Sky tall>
        <div className="auth-intro">
          <Logo />
          <p className="auth-headline">Everyone on campus, in one feed</p>
          <p>News from classmates, teachers and the administration, the moment it is posted.</p>
        </div>
      </Sky>
      <main className="auth-card">
        <Sheet>
          <div>
            <Form onSignedIn={onSignedIn} />
            <p className="auth-switch">
              {isNew ? 'Already have an account?' : 'New to Horizon?'}{' '}
              <button type="button" onClick={() => setIsNew(!isNew)}>{isNew ? 'Sign in' : 'Create an account'}</button>
            </p>
          </div>
        </Sheet>
      </main>
    </div>
  );
}
