import { SignUpForm } from '../../features/auth/index.js';
import { Logo, Sheet, Sky } from '../../shared/ui/index.js';
import './AuthPage.css';

// What people see before they are signed in: the campus under a tall sky, with the form next to it.
export function AuthPage({ onSignedIn }) {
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
          <SignUpForm onSignedIn={onSignedIn} />
        </Sheet>
      </main>
    </div>
  );
}
