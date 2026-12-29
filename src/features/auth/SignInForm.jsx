import { useRef, useState } from 'react';
import { Button, Field, PasswordField } from '../../shared/ui/index.js';
import { signIn } from './signIn.js';
import './AuthForm.css';

// Calls onSignedIn with my profile. Whatever goes wrong, the form keeps what I typed.
export function SignInForm({ onSignedIn }) {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const form = useRef(null);

  // The message under a field goes away as soon as I change that field.
  function change(name, value) {
    setValues((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined, form: undefined }));
  }

  const input = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => change(name, event.target.value),
  });

  async function submit(event) {
    event.preventDefault();
    const wrong = {};
    if (values.email.trim() === '') wrong.email = 'Enter your email address.';
    if (values.password === '') wrong.password = 'Enter your password.';
    setErrors(wrong);
    const [first] = Object.keys(wrong);
    if (first) return form.current.elements[first].focus();

    setSending(true);
    try {
      onSignedIn(await signIn(values));
    } catch (error) {
      setErrors({ form: error.message });
      setSending(false);
    }
  }

  return (
    <form className="auth-form" ref={form} onSubmit={submit} noValidate>
      <h1>Sign in</h1>
      <Field label="Email" type="email" autoComplete="username" {...input('email')} />
      <PasswordField label="Password" autoComplete="current-password" {...input('password')} />
      {errors.form && <p className="auth-error" role="alert">{errors.form}</p>}
      <Button type="submit" wide disabled={sending}>Sign in</Button>
    </form>
  );
}
