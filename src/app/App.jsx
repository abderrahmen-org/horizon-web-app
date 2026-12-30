import { Avatar, Button, Field, Sheet, Sky } from '../shared/ui/index.js';
import './App.css';

// Shows the parts of our design until the first real page replaces it.
export function App() {
  return (
    <>
      <Sky>
        <div className="page preview-title">
          <h1>Horizon</h1>
        </div>
      </Sky>
      <main className="page">
        <Sheet>
          <section className="preview-row">
            {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => <Avatar key={id} id={id} name={id} />)}
          </section>
          <section className="preview-row">
            <Button>Post</Button>
            <Button disabled>Post</Button>
            <Button look="second">Connect</Button>
            <Button look="quiet">Connected</Button>
          </section>
          <section className="preview-fields">
            <Field label="Full name" />
            <Field label="Password" type="password" hint="At least 8 characters" />
            <Field label="Email" type="email" error="Enter a valid email address." />
            <Field label="About me" multiline />
            <Button wide>Create account</Button>
          </section>
        </Sheet>
      </main>
    </>
  );
}
