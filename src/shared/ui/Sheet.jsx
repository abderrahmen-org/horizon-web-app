import './Sheet.css';

// The white sheet that lies over the bottom of the sky. A thin line separates the parts you put in it.
export function Sheet({ children }) {
  return <div className="sheet">{children}</div>;
}
