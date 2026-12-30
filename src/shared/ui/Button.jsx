import './Button.css';

// look: 'main' for what the page is about, 'second' for other actions, 'quiet' for something that is already done.
// Everything else, such as onClick, disabled or type, goes to the button itself.
export function Button({ look = 'main', wide = false, type = 'button', ...rest }) {
  return <button type={type} className={`button button-${look}${wide ? ' button-wide' : ''}`} {...rest} />;
}
