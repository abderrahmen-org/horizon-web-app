import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Field } from './Field.jsx';
import './PasswordField.css';

// A field for a password, with an eye that shows what you typed.
export function PasswordField(props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <Field {...props} type={visible ? 'text' : 'password'}>
      <button
        type="button"
        className="password-eye"
        aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible(!visible)}
      >
        <Icon size={20} aria-hidden="true" />
      </button>
    </Field>
  );
}
