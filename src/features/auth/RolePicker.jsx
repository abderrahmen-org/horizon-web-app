import { ROLES } from '../../entities/user/index.js';
import './RolePicker.css';

// Three radio buttons that look like cards, so the arrow keys and screen readers work as usual.
export function RolePicker({ value, onChange }) {
  return (
    <fieldset className="role-picker">
      <legend>I am a</legend>
      {Object.entries(ROLES).map(([role, { label, Icon }]) => (
        <label key={role}>
          <input type="radio" name="role" value={role} checked={role === value} onChange={() => onChange(role)} />
          <Icon size={22} aria-hidden="true" />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
