import './Badge.css';

function Badge({ variant = 'neutral', size = 'md', children, dot = false }) {
  return (
    <span className={`ds-badge ds-badge--${variant} ds-badge--${size}`}>
      {dot && <span className="ds-badge__dot" />}
      {children}
    </span>
  );
}

export default Badge;
