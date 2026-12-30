import { useRef, useState } from 'react';
import { ROLES } from '../../entities/user/index.js';
import { Button, Field, PasswordField } from '../../shared/ui/index.js';
import { RolePicker } from './RolePicker.jsx';
import { checkSignUp, EMPTY, signUp } from './signUp.js';
import './AuthForm.css';

// Calls onSignedIn with my profile once the account exists. Whatever goes wrong, the form keeps what I typed.
export function SignUpForm({ onSignedIn }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const form = useRef(null);
  const { field, fieldLabel } = ROLES[values.role];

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
    const wrong = checkSignUp(values);
    setErrors(wrong);
    const [first] = ['name', field, 'email', 'password'].filter((name) => wrong[name]);
    if (first) return form.current.elements[first].focus();

    setSending(true);
    try {
      onSignedIn(await signUp(values));
    } catch (error) {
      setErrors(error.status === 409 ? { email: 'This email already has an account.' } : { form: error.message });
      setSending(false);
    }
  }

  return (
    <form className="auth-form" ref={form} onSubmit={submit} noValidate>
      <h1>Create your profile</h1>
      <RolePicker value={values.role} onChange={(role) => change('role', role)} />
      <Field label="Full name" autoComplete="name" {...input('name')} />
      <Field key={field} label={fieldLabel} {...input(field)} />
      <Field label="Email" type="email" autoComplete="username" {...input('email')} />
      <PasswordField label="Password" autoComplete="new-password" hint="At least 8 characters" {...input('password')} />
      {errors.form && <p className="auth-error" role="alert">{errors.form}</p>}
      <Button type="submit" wide disabled={sending}>Create account</Button>
    </form>
  );
}
