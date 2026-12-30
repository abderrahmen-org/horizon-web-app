import { useId } from 'react';
import './Field.css';

// A label with its field. hint helps before typing, and error replaces it when something is wrong.
// Everything else, such as value, onChange or type, goes to the field itself. Children lie over it, such as an eye button.
export function Field({ label, hint, error, multiline = false, children, ...rest }) {
  const id = useId();
  const note = error ?? hint;
  const Input = multiline ? 'textarea' : 'input';
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field-box">
        <Input id={id} aria-invalid={error ? true : undefined} aria-describedby={note ? `${id}-note` : undefined} {...rest} />
        {children}
      </div>
      {note && <p id={`${id}-note`} className={error ? 'field-error' : 'field-hint'}>{note}</p>}
    </div>
  );
}
